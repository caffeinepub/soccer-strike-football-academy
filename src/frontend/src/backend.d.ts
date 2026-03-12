import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Player {
    id: string;
    age: bigint;
    status: PlayerStatus;
    joinDate: string;
    name: string;
    email: string;
    phone: string;
    position: Position;
}
export interface Event {
    id: string;
    title: string;
    date: string;
    description: string;
    category: EventCategory;
    location: string;
}
export interface Message {
    id: string;
    subject: string;
    name: string;
    isRead: boolean;
    email: string;
    message: string;
    timestamp: string;
}
export interface GalleryItem {
    id: string;
    title: string;
    description: string;
    imageUrl: string;
    category: string;
}
export interface UserProfile {
    age?: bigint;
    joinDate: string;
    name: string;
    role: string;
    email: string;
    phone?: string;
    position?: Position;
}
export enum EventCategory {
    match = "match",
    camp = "camp",
    tournament = "tournament",
    training = "training"
}
export enum PlayerStatus {
    pending = "pending",
    approved = "approved",
    rejected = "rejected"
}
export enum Position {
    goalkeeper = "goalkeeper",
    midfielder = "midfielder",
    forward = "forward",
    defender = "defender"
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    approvePlayer(id: string): Promise<void>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    createEvent(event: Event): Promise<void>;
    createGalleryItem(item: GalleryItem): Promise<void>;
    createMessage(message: Message): Promise<void>;
    createPlayer(player: Player): Promise<void>;
    deleteEvent(id: string): Promise<void>;
    deleteGalleryItem(id: string): Promise<void>;
    deletePlayer(id: string): Promise<void>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getEvents(): Promise<Array<Event>>;
    getGalleryItems(): Promise<Array<GalleryItem>>;
    getMessages(): Promise<Array<Message>>;
    getPlayers(): Promise<Array<Player>>;
    getStats(): Promise<{
        totalPlayers: bigint;
        totalEvents: bigint;
        unreadMessages: bigint;
    }>;
    getUpcomingEvents(): Promise<Array<Event>>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    markMessageAsRead(id: string): Promise<void>;
    rejectPlayer(id: string): Promise<void>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    updateEvent(id: string, event: Event): Promise<void>;
    updateGalleryItem(id: string, item: GalleryItem): Promise<void>;
    updatePlayer(id: string, player: Player): Promise<void>;
}
