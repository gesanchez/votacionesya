export interface IMessage {
  id: string;
  body: string;
}

export interface IMessaging {
  send(messages: IMessage[]): Promise<void>;
}