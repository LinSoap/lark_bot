/**
 * Lark Bot 相关类型定义
 * Type definitions for Lark Bot
 */

/**
 * 应用基础信息配置
 * Application base configuration
 */
export interface BaseConfig {
  appId: string;
  appSecret: string;
  domain: string;
}

/**
 * 文本消息内容结构
 * Text message content structure
 */
export interface TextMessageContent {
  text: string;
}

/**
 * 通用消息内容类型
 * Common message content types
 */
export interface ImageMessageContent {
  image_key: string;
}

export interface FileMessageContent {
  file_key: string;
}

export interface AudioMessageContent {
  file_key: string;
  duration: number;
}

export interface VideoMessageContent {
  file_key: string;
  duration: number;
  height: number;
  width: number;
}

export interface RichTextMessageContent {
  rich_text: RichTextElement;
}

export interface InteractiveMessageContent {
  elements: InteractiveElement[];
}

export interface ShareChatMessageContent {
  share_chat_id: string;
}

export interface ShareUserMessageContent {
  user_id: string;
}

export interface LocationMessageContent {
  latitude: number;
  longitude: number;
  title?: string;
  address?: string;
}

export interface MeetingInviteMessageContent {
  meeting_id: string;
  title: string;
  start_time: string;
  end_time: string;
  join_url: string;
}

export interface CalendarMessageContent {
  calendar_id: string;
  event_id: string;
}

export interface StickerMessageContent {
  file_key: string;
  alt: string;
}

/**
 * 富文本元素
 * Rich text element
 */
export interface RichTextElement {
  elements: RichTextNode[];
}

export interface RichTextNode {
  tag: 'text' | 'a' | 'at';
  text?: string;
  link?: string;
  user_id?: string;
}

/**
 * 交互元素
 * Interactive element
 */
export interface InteractiveElement {
  tag: 'div' | 'button' | 'img';
  text?: TextMessageContent;
  type?: 'primary' | 'default' | 'danger';
  value?: string;
  url?: string;
  img_key?: string;
}

/**
 * 消息接收事件数据结构（Lark SDK 实际传递的格式）
 * Message receive event data structure (Actual format passed by Lark SDK)
 */
export interface ReceiveMessageEvent {
  event_id?: string;
  token?: string;
  create_time?: string;
  event_type?: string;
  tenant_key?: string;
  ts?: string;
  uuid?: string;
  type?: string;
  app_id?: string;
  sender?: {
    sender_id?: {
      union_id?: string;
      user_id?: string;
      open_id?: string;
    };
    sender_type: string;
    tenant_key?: string;
  };
  message: {
    message_id: string;
    chat_id: string;
    chat_type: string;
    parent_id?: string;
    root_id?: string;
    create_time: string;
    update_time?: string;
    delete_time?: string;
    message_type?: string;
    msg_type?: string | MessageType;
    content: string;
    message_level?: number;
    mentions?: Array<{
      key: string;
      id?: {
        union_id?: string;
        user_id?: string;
        open_id?: string;
      };
      name: string;
      tenant_key?: string;
    }>;
    user_agent?: string;
    thread_id?: string;
  };
}

/**
 * 发送消息的请求参数
 * Send message request parameters
 */
export interface SendMessageRequest {
  params: {
    receive_id_type: 'open_id' | 'user_id' | 'union_id' | 'chat_id' | 'email';
  };
  data: {
    receive_id: string;
    content: string;
    msg_type: string;
    uuid?: string;
  };
}

/**
 * 回复消息的请求参数
 * Reply message request parameters
 */
export interface ReplyMessageRequest {
  path: {
    message_id: string;
  };
  data: {
    content: string;
    msg_type: string;
    uuid?: string;
  };
}

/**
 * 环境变量名称
 * Environment variable names
 */
export const ENV_VARS = {
  APP_ID: 'APP_ID',
  APP_SECRET: 'APP_SECRET',
  BASE_DOMAIN: 'BASE_DOMAIN',
} as const;

/**
 * 环境变量类型定义
 * Environment variable types
 */
export interface ProcessEnv {
  [ENV_VARS.APP_ID]: string;
  [ENV_VARS.APP_SECRET]: string;
  [ENV_VARS.BASE_DOMAIN]: string;
}

/**
 * 消息类型枚举
 * Message type enum
 */
export enum MessageType {
  TEXT = 'text',
  IMAGE = 'image',
  FILE = 'file',
  AUDIO = 'audio',
  VIDEO = 'video',
  RICH_TEXT = 'rich_text',
  INTERACTIVE = 'interactive',
  SHARE_CHAT = 'share_chat',
  SHARE_USER = 'share_user',
  LOCATION = 'location',
  MEETING_INVITE = 'meeting_invite',
  CALENDAR = 'calendar',
  STICKER = 'sticker',
}

/**
 * 聊天类型枚举
 * Chat type enum
 */
export enum ChatType {
  P2P = 'p2p',
  GROUP = 'group',
  PRIVATE = 'private',
}

/**
 * 发送者类型枚举
 * Sender type enum
 */
export enum SenderType {
  USER = 'user',
  APP = 'app',
}

/**
 * 接收者ID类型枚举
 * Receiver ID type enum
 */
export enum ReceiveIdType {
  OPEN_ID = 'open_id',
  USER_ID = 'user_id',
  UNION_ID = 'union_id',
  CHAT_ID = 'chat_id',
  EMAIL = 'email',
}