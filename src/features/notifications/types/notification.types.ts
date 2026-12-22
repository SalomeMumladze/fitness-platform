export const categories = ['WORKOUT','NUTRITION','HYDRATION','RECOVERY','PROGRAM','ACHIEVEMENT','PROGRESS','SOCIAL','MESSAGE','SYSTEM','SECURITY','ACCOUNT','SUBSCRIPTION','GENERAL'] as const;
export type Category = typeof categories[number];
export type Filter = 'all'|'unread'|'archived';
export interface NotificationItem { id:string; category:Category; type:string; priority:string; title:string; message:string; actionType:string|null; actionData:{date?:string;taskId?:string}|null; createdAt:string; readAt:string|null; archivedAt:string|null; translations?:{language:string;title:string;message:string}[] }
export interface NotificationQuery {page:number;limit:number;filter:Filter;category?:Category;language:'KA'|'EN'}
export interface NotificationPage {items:NotificationItem[];total:number;page:number;limit:number;unreadCount:number}
export interface Preference {category:Category;inAppEnabled:boolean;required:boolean}
