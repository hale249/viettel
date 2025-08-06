// lib/CategoryServiceApi.ts

export interface ServiceItem {
  id: number;
  image: string;
  title: string;
  desc: string;
  btn: string;
  link: string;
  category_id: number;
}

export interface CategoryService {
  id: number;
  name: string;
  link: string; // Sử dụng link thay vì slug
  icon?: string;
  description?: string;
  services: ServiceItem[];
}

export interface CategoryServiceResponse {
  status: number;
  message: string;
  router: string;
  data: {
    category: CategoryService;
    total: number;
    page: number;
    itempage: number;
  };
}

// Mock data cho các categories và services
const mockCategories: CategoryService[] = [
  {
    id: 1,
    name: "Giải pháp số",
    link: "giai-phap-so",
    icon: "/images/digital-solution.png",
    description: "Các giải pháp công nghệ số cho doanh nghiệp",
    services: [
      {
        id: 1,
        image: "/images/vnptca2.png",
        title: "Viettel-CA",
        desc: "Viettel CA - Chữ ký số Viettel (hay còn gọi là Chứng thư số Viettel) là dịch vụ giải pháp hiện đại an toàn và bảo mật, toàn bộ thông tin dữ liệu được xử lý mã hóa và đảm bảo tính đầy đủ của doanh nghiệp.",
        btn: "Xem chi tiết",
        link: "viettel-ca",
        category_id: 1,
      },
      {
        id: 2,
        image: "/images/vnptca2.png",
        title: "Sinvoice",
        desc: "Sinvoice giúp doanh nghiệp tạo, lập, gửi, nhận, quản lý hóa đơn bằng phương tiện điện tử, đáp ứng đầy đủ các quy trình pháp lý như hóa đơn giấy.",
        btn: "Xem chi tiết",
        link: "sinvoice",
        category_id: 1,
      },
      {
        id: 3,
        image: "/images/vnptca2.png",
        title: "vBHXH™",
        desc: "vBHXH là dịch vụ giải pháp kê khai bảo hiểm điện tử được Viettel cung cấp giúp các tổ chức doanh nghiệp, đơn vị hành chính sự nghiệp hoặc người sử dụng lao động thực hiện quản lý hồ sơ bảo hiểm xã hội điện tử.",
        btn: "Xem chi tiết",
        link: "vbhxh",
        category_id: 1,
      },
    ],
  },
  {
    id: 2,
    name: "Dịch vụ Cloud",
    link: "dich-vu-cloud",
    icon: "/images/cloud-service.png",
    description: "Các dịch vụ điện toán đám mây",
    services: [
      {
        id: 4,
        image: "/images/vnptca2.png",
        title: "Viettel Cloud Object Storage",
        desc: "Viettel Cloud Object Storage (vObject) cung cấp giải pháp lưu trữ với khả năng mở rộng không giới hạn, truy cập dữ liệu nhanh chóng và dễ dàng qua nhiều phương thức API.",
        btn: "Xem chi tiết",
        link: "viettel-cloud-object-storage",
        category_id: 2,
      },
      {
        id: 5,
        image: "/images/vnptca2.png",
        title: "Viettel Cloud",
        desc: "Viettel Start Cloud (vServer) là dịch vụ máy chủ ảo Cloud Server do Viettel nghiên cứu và phát triển, sử dụng giải pháp công nghệ OpenStack.",
        btn: "Xem chi tiết",
        link: "viettel-cloud",
        category_id: 2,
      },
    ],
  },
  {
    id: 3,
    name: "Hợp đồng điện tử",
    link: "hop-dong-dien-tu",
    icon: "/images/contract.png",
    description: "Giải pháp hợp đồng và ký số điện tử",
    services: [
      {
        id: 6,
        image: "/images/vnptca2.png",
        title: "vContract",
        desc: "Hợp đồng điện tử Viettel (vContract) cho phép doanh nghiệp quản lý và ký số các loại hợp đồng, tài liệu với khách hàng, đối tác qua internet.",
        btn: "Xem chi tiết",
        link: "vcontract",
        category_id: 3,
      },
    ],
  },
];

// API Functions
export async function getCategoryServices(
  link: string
): Promise<CategoryServiceResponse> {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 500));

  const category = mockCategories.find((cat) => cat.link === link);

  if (!category) {
    throw new Error(`Category with link "${link}" not found`);
  }

  return {
    status: 1,
    message: "success",
    router: "CategoryServices",
    data: {
      category,
      total: category.services.length,
      page: 0,
      itempage: 12,
    },
  };
}

export async function getAllCategories(): Promise<CategoryService[]> {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 300));

  return mockCategories.map((cat) => ({
    ...cat,
    services: [], // Don't include services in list view
  }));
}

export async function getServiceDetail(
  link: string
): Promise<ServiceItem | null> {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 400));

  // Tìm service trong tất cả categories
  for (const category of mockCategories) {
    const service = category.services.find((service) => service.link === link);
    if (service) {
      return service;
    }
  }

  return null;
}

// Helper function để lấy category chứa service này
export async function getCategoryByServiceLink(
  serviceLink: string
): Promise<CategoryService | null> {
  await new Promise((resolve) => setTimeout(resolve, 300));

  for (const category of mockCategories) {
    const hasService = category.services.some(
      (service) => service.link === serviceLink
    );
    if (hasService) {
      return category;
    }
  }

  return null;
}
