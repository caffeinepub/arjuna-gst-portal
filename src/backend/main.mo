import Text "mo:core/Text";
import Time "mo:core/Time";
import Principal "mo:core/Principal";
import Iter "mo:core/Iter";
import Array "mo:core/Array";
import Map "mo:core/Map";
import Runtime "mo:core/Runtime";
import Option "mo:core/Option";
import Nat "mo:core/Nat";
import AccessControl "authorization/access-control";
import MixinAuthorization "authorization/MixinAuthorization";

actor {
  // Initialize access control
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  public type GSTRole = {
    #taxpayer;
    #chartered_accountant;
    #admin;
  };

  public type UserProfile = {
    displayName : Text;
    email : Text;
    phone : Text;
    address : Text;
    gstRole : GSTRole;
    passwordHash : Text;
  };

  public type BusinessType = {
    #Proprietorship;
    #Partnership;
    #LLP;
    #PvtLtd;
    #PublicLtd;
    #HUF;
    #Trust;
    #Others;
  };

  public type BusinessStatus = {
    #Active;
    #Suspended;
    #Cancelled;
  };

  public type Business = {
    id : Nat;
    ownerId : Principal;
    name : Text;
    pan : Text;
    gstin : Text;
    address : Text;
    stateCode : Nat;
    businessType : BusinessType;
    turnover : Float;
    registrationDate : Int;
    status : BusinessStatus;
  };

  public type ReturnType = {
    #GSTR1;
    #GSTR3B;
    #GSTR9;
    #GSTR2A;
    #GSTR2B;
  };

  public type ReturnStatus = {
    #Draft;
    #Submitted;
    #Filed;
    #Processing;
  };

  public type GSTReturn = {
    id : Nat;
    userId : Principal;
    gstin : Text;
    period : Text;
    returnType : ReturnType;
    status : ReturnStatus;
    totalTaxableValue : Float;
    cgst : Float;
    sgst : Float;
    igst : Float;
    cess : Float;
    filingDate : ?Int;
  };

  public type Invoice = {
    id : Nat;
    ownerId : Principal;
    invoiceNumber : Text;
    date : Int;
    supplierGSTIN : Text;
    receiverGSTIN : Text;
    totalTax : Float;
    grandTotal : Float;
    status : Text;
    invoiceType : Text;
  };

  public type CAClient = {
    caId : Principal;
    clientId : Principal;
    gstin : Text;
  };

  let userProfiles = Map.empty<Principal, UserProfile>();
  let businesses = Map.empty<Nat, Business>();
  let gstinToBusinessId = Map.empty<Text, Nat>();
  let userBusinesses = Map.empty<Principal, [Nat]>();
  let returns = Map.empty<Nat, GSTReturn>();
  let invoices = Map.empty<Nat, Invoice>();
  let caClients = Map.empty<Principal, [CAClient]>();
  var nextBusinessId = 1;
  var nextReturnId = 1;
  var nextInvoiceId = 1;

  func isAdmin(caller : Principal) : Bool {
    switch (userProfiles.get(caller)) {
      case (?profile) {
        if (profile.gstRole == #admin) {
          return true;
        };
        false;
      };
      case (null) { false };
    };
  };

  func isTaxpayer(caller : Principal) : Bool {
    switch (userProfiles.get(caller)) {
      case (?profile) {
        switch (profile.gstRole) {
          case (#taxpayer) { true };
          case (_) { false };
        };
      };
      case (null) { false };
    };
  };

  func isCA(caller : Principal) : Bool {
    switch (userProfiles.get(caller)) {
      case (?profile) {
        switch (profile.gstRole) {
          case (#chartered_accountant) { true };
          case (_) { false };
        };
      };
      case (null) { false };
    };
  };

  func ownsGSTIN(caller : Principal, gstin : Text) : Bool {
    switch (gstinToBusinessId.get(gstin)) {
      case (?businessId) {
        switch (businesses.get(businessId)) {
          case (?business) { business.ownerId == caller };
          case (null) { false };
        };
      };
      case (null) { false };
    };
  };

  func isClientOfCA(caId : Principal, gstin : Text) : Bool {
    switch (caClients.get(caId)) {
      case (?clients) {
        clients.find(func(c) { c.gstin == gstin }) != null;
      };
      case (null) { false };
    };
  };

  func canAccessGSTIN(caller : Principal, gstin : Text) : Bool {
    isAdmin(caller) or ownsGSTIN(caller, gstin) or isClientOfCA(caller, gstin);
  };

  func canAccessBusiness(caller : Principal, businessId : Nat) : Bool {
    if (isAdmin(caller)) {
      return true;
    };
    switch (businesses.get(businessId)) {
      case (?business) {
        business.ownerId == caller or isClientOfCA(caller, business.gstin);
      };
      case (null) { false };
    };
  };

  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (caller.isAnonymous()) {
      Runtime.trap("Unauthorized: Anonymous users cannot access profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller.isAnonymous()) {
      Runtime.trap("Unauthorized: Anonymous users cannot access profiles");
    };
    if (caller != user and not isAdmin(caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile unless admin");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (caller.isAnonymous()) {
      Runtime.trap("Unauthorized: Anonymous users cannot save profiles");
    };
    userProfiles.add(caller, profile);
  };

  public shared ({ caller }) func registerUser(profile : UserProfile) : async () {
    if (caller.isAnonymous()) {
      Runtime.trap("Unauthorized: Anonymous users cannot register");
    };
    switch (userProfiles.get(caller)) {
      case (?_) { Runtime.trap("User already registered") };
      case (null) { userProfiles.add(caller, profile) };
    };
  };

  public shared ({ caller }) func updateProfile(name : Text, phone : Text, address : Text) : async () {
    if (caller.isAnonymous()) {
      Runtime.trap("Unauthorized: Anonymous users cannot update profiles");
    };
    switch (userProfiles.get(caller)) {
      case (?profile) {
        let updated = {
          displayName = name;
          email = profile.email;
          phone = phone;
          address = address;
          gstRole = profile.gstRole;
          passwordHash = profile.passwordHash;
        };
        userProfiles.add(caller, updated);
      };
      case (null) { Runtime.trap("Profile not found") };
    };
  };

  public shared ({ caller }) func createBusiness(
    name : Text,
    pan : Text,
    address : Text,
    stateCode : Nat,
    businessType : BusinessType,
    turnover : Float,
  ) : async Nat {
    if (caller.isAnonymous()) {
      Runtime.trap("Unauthorized: Anonymous users cannot create businesses");
    };
    if (not isTaxpayer(caller) and not isAdmin(caller)) {
      Runtime.trap("Unauthorized: Only taxpayers and admins can create businesses");
    };

    if (pan.size() != 10) {
      Runtime.trap("Invalid PAN format");
    };
    if (stateCode < 1 or stateCode > 37) {
      Runtime.trap("Invalid state code");
    };

    let businessId = nextBusinessId;
    nextBusinessId += 1;

    let gstin = generateGSTIN(stateCode, pan, businessId);

    let business : Business = {
      id = businessId;
      ownerId = caller;
      name;
      pan;
      gstin;
      address;
      stateCode;
      businessType;
      turnover;
      registrationDate = Time.now();
      status = #Active;
    };

    businesses.add(businessId, business);
    gstinToBusinessId.add(gstin, businessId);

    let currentBusinesses = userBusinesses.get(caller).get([]);
    userBusinesses.add(caller, currentBusinesses.concat([businessId]));

    businessId;
  };

  public query ({ caller }) func getBusiness(businessId : Nat) : async ?Business {
    if (caller.isAnonymous()) {
      Runtime.trap("Unauthorized: Anonymous users cannot view businesses");
    };
    if (not canAccessBusiness(caller, businessId)) {
      Runtime.trap("Unauthorized: Cannot access this business");
    };
    businesses.get(businessId);
  };

  public query ({ caller }) func getMyBusinesses() : async [Business] {
    if (caller.isAnonymous()) {
      Runtime.trap("Unauthorized: Anonymous users cannot view businesses");
    };
    if (not isTaxpayer(caller) and not isAdmin(caller)) {
      Runtime.trap("Unauthorized: Only taxpayers can view their businesses");
    };

    let businessIds = userBusinesses.get(caller).get([]);
    businessIds.map(func(id) { businesses.get(id) }).filterMap(func(optBiz) { optBiz });
  };

  public query ({ caller }) func getAllBusinesses() : async [Business] {
    if (not isAdmin(caller)) {
      Runtime.trap("Unauthorized: Only admins can view all businesses");
    };
    businesses.values().toArray();
  };

  public shared ({ caller }) func createReturn(
    gstin : Text,
    period : Text,
    returnType : ReturnType,
    totalTaxableValue : Float,
    cgst : Float,
    sgst : Float,
    igst : Float,
    cess : Float,
  ) : async Nat {
    if (caller.isAnonymous()) {
      Runtime.trap("Unauthorized: Anonymous users cannot create returns");
    };
    if (not canAccessGSTIN(caller, gstin)) {
      Runtime.trap("Unauthorized: Cannot create return for this GSTIN");
    };

    let returnId = nextReturnId;
    nextReturnId += 1;

    let gstReturn : GSTReturn = {
      id = returnId;
      userId = caller;
      gstin;
      period;
      returnType;
      status = #Draft;
      totalTaxableValue;
      cgst;
      sgst;
      igst;
      cess;
      filingDate = null;
    };

    returns.add(returnId, gstReturn);
    returnId;
  };

  public query ({ caller }) func getReturn(returnId : Nat) : async ?GSTReturn {
    if (caller.isAnonymous()) {
      Runtime.trap("Unauthorized: Anonymous users cannot view returns");
    };
    switch (returns.get(returnId)) {
      case (?gstReturn) {
        if (not canAccessGSTIN(caller, gstReturn.gstin)) {
          Runtime.trap("Unauthorized: Cannot access this return");
        };
        ?gstReturn;
      };
      case (null) { null };
    };
  };

  public query ({ caller }) func getReturnsByGSTIN(gstin : Text) : async [GSTReturn] {
    if (caller.isAnonymous()) {
      Runtime.trap("Unauthorized: Anonymous users cannot view returns");
    };
    if (not canAccessGSTIN(caller, gstin)) {
      Runtime.trap("Unauthorized: Cannot access returns for this GSTIN");
    };

    returns.values().toArray().filter(func(r) { r.gstin == gstin });
  };

  public shared ({ caller }) func createInvoice(
    invoiceNumber : Text,
    supplierGSTIN : Text,
    receiverGSTIN : Text,
    totalTax : Float,
    grandTotal : Float,
    invoiceType : Text,
  ) : async Nat {
    if (caller.isAnonymous()) {
      Runtime.trap("Unauthorized: Anonymous users cannot create invoices");
    };
    if (not canAccessGSTIN(caller, supplierGSTIN)) {
      Runtime.trap("Unauthorized: Cannot create invoice for this GSTIN");
    };

    let invoiceId = nextInvoiceId;
    nextInvoiceId += 1;

    let invoice : Invoice = {
      id = invoiceId;
      ownerId = caller;
      invoiceNumber;
      date = Time.now();
      supplierGSTIN;
      receiverGSTIN;
      totalTax;
      grandTotal;
      status = "Draft";
      invoiceType;
    };

    invoices.add(invoiceId, invoice);
    invoiceId;
  };

  public query ({ caller }) func getInvoice(invoiceId : Nat) : async ?Invoice {
    if (caller.isAnonymous()) {
      Runtime.trap("Unauthorized: Anonymous users cannot view invoices");
    };
    switch (invoices.get(invoiceId)) {
      case (?invoice) {
        if (invoice.ownerId != caller and not isAdmin(caller)) {
          Runtime.trap("Unauthorized: Cannot access this invoice");
        };
        ?invoice;
      };
      case (null) { null };
    };
  };

  public query ({ caller }) func getMyInvoices() : async [Invoice] {
    if (caller.isAnonymous()) {
      Runtime.trap("Unauthorized: Anonymous users cannot view invoices");
    };
    if (not isTaxpayer(caller) and not isAdmin(caller)) {
      Runtime.trap("Unauthorized: Only taxpayers can view their invoices");
    };

    invoices.values().toArray().filter(func(inv) { inv.ownerId == caller });
  };

  public query ({ caller }) func getAllInvoices() : async [Invoice] {
    if (not isAdmin(caller)) {
      Runtime.trap("Unauthorized: Only admins can view all invoices");
    };
    invoices.values().toArray();
  };

  public shared ({ caller }) func addClient(clientId : Principal, gstin : Text) : async () {
    if (caller.isAnonymous()) {
      Runtime.trap("Unauthorized: Anonymous users cannot add clients");
    };
    if (not isCA(caller)) {
      Runtime.trap("Unauthorized: Only CAs can add clients");
    };

    let client : CAClient = {
      caId = caller;
      clientId;
      gstin;
    };

    let currentClients = caClients.get(caller).get([]);
    caClients.add(caller, currentClients.concat([client]));
  };

  public shared ({ caller }) func removeClient(gstin : Text) : async () {
    if (caller.isAnonymous()) {
      Runtime.trap("Unauthorized: Anonymous users cannot remove clients");
    };
    if (not isCA(caller)) {
      Runtime.trap("Unauthorized: Only CAs can remove clients");
    };

    let currentClients = caClients.get(caller).get([]);
    caClients.add(caller, currentClients.filter(func(c) { c.gstin != gstin }));
  };

  public query ({ caller }) func getMyClients() : async [CAClient] {
    if (caller.isAnonymous()) {
      Runtime.trap("Unauthorized: Anonymous users cannot view clients");
    };
    if (not isCA(caller)) {
      Runtime.trap("Unauthorized: Only CAs can view their clients");
    };

    caClients.get(caller).get([]);
  };

  public query ({ caller }) func getAllUserProfiles() : async [UserProfile] {
    if (not isAdmin(caller)) {
      Runtime.trap("Unauthorized: Only admins can view all user profiles");
    };
    userProfiles.values().toArray();
  };

  public query ({ caller }) func getAllReturns() : async [GSTReturn] {
    if (not isAdmin(caller)) {
      Runtime.trap("Unauthorized: Only admins can view all returns");
    };
    returns.values().toArray();
  };

  public shared ({ caller }) func assignAdminRole(user : Principal) : async () {
    if (not isAdmin(caller)) {
      Runtime.trap("Unauthorized: Only admins can assign admin role");
    };
    switch (userProfiles.get(user)) {
      case (?profile) {
        let updated = {
          displayName = profile.displayName;
          email = profile.email;
          phone = profile.phone;
          address = profile.address;
          gstRole = #admin;
          passwordHash = profile.passwordHash;
        };
        userProfiles.add(user, updated);
      };
      case (null) { Runtime.trap("User not found") };
    };
  };

  func generateGSTIN(stateCode : Nat, pan : Text, entityNumber : Nat) : Text {
    let stateStr = if (stateCode < 10) { "0" # stateCode.toText() } else { stateCode.toText() };
    let entityStr = (entityNumber % 10).toText();
    stateStr # pan # entityStr # "Z" # "X";
  };
};
