export type StaffOption = {
  id: string;
  name: string;
};

export type CreateAssistanceRequest = {
  staffId: string;
  reason: string;
  messageLink?: string;
};

export type AssistanceResponse = {
  success: boolean;
  message: string;
};