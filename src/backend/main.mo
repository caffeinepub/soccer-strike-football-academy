import Map "mo:core/Map";
import Array "mo:core/Array";
import Text "mo:core/Text";
import Iter "mo:core/Iter";
import Order "mo:core/Order";
import Set "mo:core/Set";
import Runtime "mo:core/Runtime";
import Principal "mo:core/Principal";
import AccessControl "authorization/access-control";
import MixinAuthorization "authorization/MixinAuthorization";
import MixinStorage "blob-storage/Mixin";

actor {
  // Attach authorization system
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  include MixinStorage();

  // User Profile System
  public type UserProfile = {
    name : Text;
    email : Text;
    role : Text; // "admin" or "player"
    age : ?Nat;
    position : ?Position;
    phone : ?Text;
    joinDate : Text;
  };

  let userProfiles = Map.empty<Principal, UserProfile>();

  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  // Player Types
  type Position = {
    #goalkeeper;
    #defender;
    #midfielder;
    #forward;
  };

  module Position {
    public func compare(p1 : Position, p2 : Position) : Order.Order {
      switch (p1, p2) {
        case (#goalkeeper, #goalkeeper) { #equal };
        case (#defender, #defender) { #equal };
        case (#midfielder, #midfielder) { #equal };
        case (#forward, #forward) { #equal };
        case (#goalkeeper, _) { #less };
        case (_, #goalkeeper) { #greater };
        case (#defender, _) { #less };
        case (_, #defender) { #greater };
        case (#midfielder, #forward) { #less };
        case (#forward, #midfielder) { #greater };
      };
    };
  };

  type PlayerStatus = {
    #pending;
    #approved;
    #rejected;
  };

  type Player = {
    id : Text;
    name : Text;
    email : Text;
    age : Nat;
    position : Position;
    phone : Text;
    joinDate : Text;
    status : PlayerStatus;
  };

  module Player {
    public func compare(p1 : Player, p2 : Player) : Order.Order {
      Text.compare(p1.id, p2.id);
    };

    public func compareByEmail(p1 : Player, p2 : Player) : Order.Order {
      Text.compare(p1.email, p2.email);
    };

    public func compareByAge(p1 : Player, p2 : Player) : Order.Order {
      Nat.compare(p1.age, p2.age);
    };

    public func compareByName(p1 : Player, p2 : Player) : Order.Order {
      Text.compare(p1.name, p2.name);
    };

    public func compareByPosition(p1 : Player, p2 : Player) : Order.Order {
      Position.compare(p1.position, p2.position);
    };
  };

  // Event Types
  type EventCategory = {
    #training;
    #match;
    #tournament;
    #camp;
  };

  module EventCategory {
    public func compare(c1 : EventCategory, c2 : EventCategory) : Order.Order {
      switch (c1, c2) {
        case (#training, #training) { #equal };
        case (#match, #match) { #equal };
        case (#tournament, #tournament) { #equal };
        case (#camp, #camp) { #equal };
        case (#training, _) { #less };
        case (_, #training) { #greater };
        case (#match, _) { #less };
        case (_, #match) { #greater };
        case (#tournament, #camp) { #less };
        case (#camp, #tournament) { #greater };
      };
    };
  };

  type Event = {
    id : Text;
    title : Text;
    description : Text;
    date : Text;
    location : Text;
    category : EventCategory;
  };

  module Event {
    public func compare(e1 : Event, e2 : Event) : Order.Order {
      Text.compare(e1.id, e2.id);
    };

    public func compareByCategory(e1 : Event, e2 : Event) : Order.Order {
      EventCategory.compare(e1.category, e2.category);
    };

    public func compareByDate(e1 : Event, e2 : Event) : Order.Order {
      Text.compare(e1.date, e2.date);
    };
  };

  // Message Types
  type Message = {
    id : Text;
    name : Text;
    email : Text;
    subject : Text;
    message : Text;
    timestamp : Text;
    isRead : Bool;
  };

  module Message {
    public func compare(m1 : Message, m2 : Message) : Order.Order {
      Text.compare(m1.id, m2.id);
    };
  };

  // Gallery Types
  type GalleryItem = {
    id : Text;
    title : Text;
    description : Text;
    imageUrl : Text;
    category : Text;
  };

  module GalleryItem {
    public func compare(g1 : GalleryItem, g2 : GalleryItem) : Order.Order {
      Text.compare(g1.id, g2.id);
    };
  };

  // Storage
  let idSet = Set.empty<Text>();
  let players = Map.empty<Text, Player>();
  let events = Map.empty<Text, Event>();
  let messages = Map.empty<Text, Message>();
  let gallery = Map.empty<Text, GalleryItem>();

  func checkUniqueId(id : Text) {
    if (idSet.contains(id)) {
      Runtime.trap("ID must be unique!");
    };
  };

  // Player Management Functions
  public shared ({ caller }) func createPlayer(player : Player) : async () {
    // Anyone can register as a player (pending approval)
    checkUniqueId(player.id);
    idSet.add(player.id);
    players.add(player.id, player);
  };

  public shared ({ caller }) func updatePlayer(id : Text, player : Player) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can update players");
    };
    if (player.id != id) {
      Runtime.trap("Player ID mismatch");
    };
    switch (players.get(id)) {
      case null { Runtime.trap("Player not found") };
      case (?_) {
        players.add(id, player);
      };
    };
  };

  public shared ({ caller }) func deletePlayer(id : Text) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can delete players");
    };
    switch (players.get(id)) {
      case null { Runtime.trap("Player not found") };
      case (?_) {
        players.remove(id);
        idSet.remove(id);
      };
    };
  };

  public shared ({ caller }) func approvePlayer(id : Text) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can approve players");
    };
    switch (players.get(id)) {
      case null { Runtime.trap("Player not found") };
      case (?player) {
        let updatedPlayer = {
          id = player.id;
          name = player.name;
          email = player.email;
          age = player.age;
          position = player.position;
          phone = player.phone;
          joinDate = player.joinDate;
          status = #approved;
        };
        players.add(id, updatedPlayer);
      };
    };
  };

  public shared ({ caller }) func rejectPlayer(id : Text) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can reject players");
    };
    switch (players.get(id)) {
      case null { Runtime.trap("Player not found") };
      case (?player) {
        let updatedPlayer = {
          id = player.id;
          name = player.name;
          email = player.email;
          age = player.age;
          position = player.position;
          phone = player.phone;
          joinDate = player.joinDate;
          status = #rejected;
        };
        players.add(id, updatedPlayer);
      };
    };
  };

  public query ({ caller }) func getPlayers() : async [Player] {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can view all players");
    };
    players.values().toArray().sort();
  };

  // Event Management Functions
  public shared ({ caller }) func createEvent(event : Event) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can create events");
    };
    checkUniqueId(event.id);
    idSet.add(event.id);
    events.add(event.id, event);
  };

  public shared ({ caller }) func updateEvent(id : Text, event : Event) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can update events");
    };
    if (event.id != id) {
      Runtime.trap("Event ID mismatch");
    };
    switch (events.get(id)) {
      case null { Runtime.trap("Event not found") };
      case (?_) {
        events.add(id, event);
      };
    };
  };

  public shared ({ caller }) func deleteEvent(id : Text) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can delete events");
    };
    switch (events.get(id)) {
      case null { Runtime.trap("Event not found") };
      case (?_) {
        events.remove(id);
        idSet.remove(id);
      };
    };
  };

  // Public: Anyone can view events
  public query func getEvents() : async [Event] {
    events.values().toArray().sort();
  };

  // Public: Anyone can view upcoming events
  public query func getUpcomingEvents() : async [Event] {
    // Note: In a real implementation, you would filter by date
    // For now, returning all events sorted by date
    events.values().toArray().sort(Event.compareByDate);
  };

  // Contact Message Functions
  public shared ({ caller }) func createMessage(message : Message) : async () {
    // Public: Anyone can submit a contact form
    checkUniqueId(message.id);
    idSet.add(message.id);
    messages.add(message.id, message);
  };

  public shared ({ caller }) func markMessageAsRead(id : Text) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can mark messages as read");
    };
    switch (messages.get(id)) {
      case null { Runtime.trap("Message not found") };
      case (?message) {
        let updatedMessage = {
          id = message.id;
          name = message.name;
          email = message.email;
          subject = message.subject;
          message = message.message;
          timestamp = message.timestamp;
          isRead = true;
        };
        messages.add(id, updatedMessage);
      };
    };
  };

  public query ({ caller }) func getMessages() : async [Message] {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can view messages");
    };
    messages.values().toArray().sort();
  };

  // Gallery Functions
  public shared ({ caller }) func createGalleryItem(item : GalleryItem) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can create gallery items");
    };
    checkUniqueId(item.id);
    idSet.add(item.id);
    gallery.add(item.id, item);
  };

  public shared ({ caller }) func updateGalleryItem(id : Text, item : GalleryItem) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can update gallery items");
    };
    if (item.id != id) {
      Runtime.trap("Gallery item ID mismatch");
    };
    switch (gallery.get(id)) {
      case null { Runtime.trap("Gallery item not found") };
      case (?_) {
        gallery.add(id, item);
      };
    };
  };

  public shared ({ caller }) func deleteGalleryItem(id : Text) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can delete gallery items");
    };
    switch (gallery.get(id)) {
      case null { Runtime.trap("Gallery item not found") };
      case (?_) {
        gallery.remove(id);
        idSet.remove(id);
      };
    };
  };

  // Public: Anyone can view gallery items
  public query func getGalleryItems() : async [GalleryItem] {
    gallery.values().toArray().sort();
  };

  // Admin Stats Function
  public query ({ caller }) func getStats() : async {
    totalPlayers : Nat;
    totalEvents : Nat;
    unreadMessages : Nat;
  } {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can view stats");
    };
    
    let unreadCount = messages.values().filter(func(m : Message) : Bool { not m.isRead }).size();
    
    {
      totalPlayers = players.size();
      totalEvents = events.size();
      unreadMessages = unreadCount;
    };
  };
};
