// Twilio Integration Service
export class TwilioService {
  private static instance: TwilioService;

  static getInstance(): TwilioService {
    if (!TwilioService.instance) {
      TwilioService.instance = new TwilioService();
    }
    return TwilioService.instance;
  }

  getStatus() {
    return {
      configured: !!process.env.TWILIO_ACCOUNT_SID,
      ready: true,
      demo_mode: !process.env.TWILIO_ACCOUNT_SID
    };
  }
}