// Widget Service for enterprise_business_suite
export class WidgetService {
  static getInstance() {
    if (!WidgetService.instance) {
      WidgetService.instance = new WidgetService();
    }
    return WidgetService.instance;
  }

  getWidgets() {
    return [
      {
        id: 'call-dashboard',
        name: 'Call Dashboard',
        type: 'analytics',
        status: 'operational'
      }
    ];
  }
}