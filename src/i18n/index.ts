import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    translation: {
      // Navigation
      "dashboardGallery": "Dashboard Gallery",
      "home": "Home",
      "dashboards": "Dashboards",
      "search": "Search dashboards...",
      "filter": "Filter",
      "allThemes": "All Themes",
      "oceanBlue": "Ocean Blue",
      "forestGreen": "Forest Green",
      "sunsetOrange": "Sunset Orange",
      "royalPurple": "Royal Purple",
      "rosePink": "Rose Pink",
      
      // Dashboard Types
      "analytics": "Analytics Dashboard",
      "sales": "Sales Dashboard",
      "ecommerce": "E-commerce Dashboard",
      "social": "Social Media Dashboard",
      "finance": "Finance Dashboard",
      "hr": "HR Management",
      "project": "Project Management",
      "inventory": "Inventory Management",
      "support": "Customer Support",
      "marketing": "Marketing Analytics",
      "production": "Production Management",
      "supply": "Supply Chain",
      "quality": "Quality Control",
      "realestate": "Real Estate",
      "healthcare": "Healthcare Dashboard",
      "education": "Education Management",
      "transportation": "Transportation",
      "energy": "Energy Management",
      "security": "Security & Monitoring",
      "restaurant": "Restaurant Management",
      "retail": "Retail Management",
      "banking": "Banking & Finance",
      "insurance": "Insurance Dashboard",
      "travel": "Travel & Tourism",
      "gaming": "Gaming Analytics",
      
      // Common UI
      "revenue": "Revenue",
      "users": "Users",
      "orders": "Orders",
      "growth": "Growth",
      "today": "Today",
      "thisWeek": "This Week",
      "thisMonth": "This Month",
      "viewDashboard": "View Dashboard",
      "darkMode": "Dark Mode",
      "lightMode": "Light Mode",
      "language": "Language",
      
      // KPI Cards
      "totalRevenue": "Total Revenue",
      "totalUsers": "Total Users",
      "totalOrders": "Total Orders",
      "conversionRate": "Conversion Rate",
      
      // Time periods
      "last7days": "Last 7 days",
      "last30days": "Last 30 days",
      "last90days": "Last 90 days",
      
      // Chart titles
      "salesTrend": "Sales Trend",
      "userActivity": "User Activity",
      "revenueBreakdown": "Revenue Breakdown",
      "topProducts": "Top Products"
    }
  },
  ar: {
    translation: {
      // Navigation
      "dashboardGallery": "معرض لوحات التحكم",
      "home": "الرئيسية",
      "dashboards": "لوحات التحكم",
      "search": "البحث في لوحات التحكم...",
      "filter": "تصفية",
      "allThemes": "جميع التصاميم",
      "oceanBlue": "أزرق محيطي",
      "forestGreen": "أخضر غابات",
      "sunsetOrange": "برتقالي الغروب",
      "royalPurple": "بنفسجي ملكي",
      "rosePink": "وردي فاتح",
      
      // Dashboard Types
      "analytics": "لوحة تحكم التحليلات",
      "sales": "لوحة تحكم المبيعات",
      "ecommerce": "لوحة تحكم التجارة الإلكترونية",
      "social": "لوحة تحكم وسائل التواصل",
      "finance": "لوحة تحكم المالية",
      "hr": "إدارة الموارد البشرية",
      "project": "إدارة المشاريع",
      "inventory": "إدارة المخازن",
      "support": "دعم العملاء",
      "marketing": "تحليلات التسويق",
      "production": "إدارة الإنتاج",
      "supply": "سلسلة التوريد",
      "quality": "مراقبة الجودة",
      "realestate": "العقارات",
      "healthcare": "لوحة تحكم الرعاية الصحية",
      "education": "إدارة التعليم",
      "transportation": "النقل والمواصلات",
      "energy": "إدارة الطاقة",
      "security": "الأمان والمراقبة",
      "restaurant": "إدارة المطاعم",
      "retail": "إدارة التجزئة",
      "banking": "المصرفية والمالية",
      "insurance": "لوحة تحكم التأمين",
      "travel": "السفر والسياحة",
      "gaming": "تحليلات الألعاب",
      
      // Common UI
      "revenue": "الإيرادات",
      "users": "المستخدمون",
      "orders": "الطلبات",
      "growth": "النمو",
      "today": "اليوم",
      "thisWeek": "هذا الأسبوع",
      "thisMonth": "هذا الشهر",
      "viewDashboard": "عرض لوحة التحكم",
      "darkMode": "الوضع الليلي",
      "lightMode": "الوضع النهاري",
      "language": "اللغة",
      
      // KPI Cards
      "totalRevenue": "إجمالي الإيرادات",
      "totalUsers": "إجمالي المستخدمين",
      "totalOrders": "إجمالي الطلبات",
      "conversionRate": "معدل التحويل",
      
      // Time periods
      "last7days": "آخر 7 أيام",
      "last30days": "آخر 30 يوم",
      "last90days": "آخر 90 يوم",
      
      // Chart titles
      "salesTrend": "اتجاه المبيعات",
      "userActivity": "نشاط المستخدمين",
      "revenueBreakdown": "تفصيل الإيرادات",
      "topProducts": "أفضل المنتجات"
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'en',
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;