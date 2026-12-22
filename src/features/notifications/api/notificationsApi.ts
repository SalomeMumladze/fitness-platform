import { api } from '@/services/api';
import type {NotificationItem,NotificationQuery,NotificationPage,Preference} from '../types/notification.types';
export const notificationsApi = api.enhanceEndpoints({addTagTypes:['Notifications','NotificationPreferences']}).injectEndpoints({endpoints:b=>({
 getNotifications:b.query<NotificationPage,NotificationQuery>({query:params=>({url:'/notifications',params}),providesTags:['Notifications']}),
 getNotificationCount:b.query<{unreadCount:number},void>({query:()=>'/notifications/unread-count',providesTags:['Notifications']}),
 getNotification:b.query<NotificationItem,string>({query:id=>`/notifications/${id}`}),
 changeNotification:b.mutation<{id:string},{id:string;action:'read'|'unread'|'archive'|'restore'|'delete'}>({query:({id,action})=>({url:`/notifications/${id}${action==='delete'?'':`/${action}`}`,method:action==='delete'?'DELETE':'PATCH'}),invalidatesTags:['Notifications']}),
 readAllNotifications:b.mutation<{updatedCount:number},void>({query:()=>({url:'/notifications/read-all',method:'PATCH'}),invalidatesTags:['Notifications']}),
 getNotificationPreferences:b.query<Preference[],void>({query:()=>'/notifications/settings',providesTags:['NotificationPreferences']}),
 updateNotificationPreference:b.mutation<unknown,Pick<Preference,'category'|'inAppEnabled'>>({query:body=>({url:'/notifications/settings',method:'PATCH',body}),invalidatesTags:['NotificationPreferences']})
})});
export const {useGetNotificationsQuery,useGetNotificationCountQuery,useChangeNotificationMutation,useReadAllNotificationsMutation,useGetNotificationPreferencesQuery,useUpdateNotificationPreferenceMutation}=notificationsApi;
