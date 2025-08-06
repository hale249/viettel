export type MenuItem = {
  label: string
  href?: string
  children?: MenuItem[]
}
export const menu: MenuItem[] = [
  {
    label: "Trang chủ",
    href: "/",
  },
  {
    label: "Tin tức sự kiện",
    href: "/tin-tuc",
  },
  {
    label: "Sản phẩm dịch vụ",
    children: [
      {
        label: "Di động",
        children: [
          { label: "Gói cước", href: "/san-pham/di-dong/goi-cuoc" },
          { label: "Điện thoại vệ tinh", href: "/san-pham/di-dong/dien-thoai-ve-tinh" },
          { label: "Dịch vụ quốc tế", href: "/san-pham/di-dong/dich-vu-quoc-te" },
        ],
      },
      {
        label: "Internet - TV - Camera",
        children: [
          { label: "Internet", href: "/san-pham/internet/internet" },
          { label: "Truyền hình MyTV", href: "/san-pham/internet/mytv" },
          { label: "Camera", href: "/san-pham/internet/camera" },
          { label: "Combo", href: "/san-pham/internet/combo" },
        ],
      },
      {
        label: "Thiết bị",
        children: [
          { label: "Camera, Box truyền hình, Mesh", href: "/san-pham/thiet-bi" },
        ],
      },
      {
        label: "Dịch vụ doanh nghiệp",
        children: [
          {
            label: "Công nghệ thông tin",
            children: [
              { label: "VNPT-CA", href: "/doanh-nghiep/cntt/vnpt-ca" },
              { label: "VNPT-BHXH", href: "/doanh-nghiep/cntt/vnpt-bhxh" },
              { label: "VNPT-Invoice", href: "/doanh-nghiep/cntt/vnpt-invoice" },
              { label: "VNPT-Invoice POS", href: "/doanh-nghiep/cntt/vnpt-invoice-pos" },
              { label: "VNPT-BMIS", href: "/doanh-nghiep/cntt/vnpt-bmis" },
              { label: "VNPT-ORM", href: "/doanh-nghiep/cntt/vnpt-orm" },
              { label: "VNPT-eKYC", href: "/doanh-nghiep/cntt/vnpt-ekyc" },
              { label: "VNPT-eContract", href: "/doanh-nghiep/cntt/vnpt-econtract" },
              { label: "VNPT-Check", href: "/doanh-nghiep/cntt/vnpt-check" },
              { label: "VNPT-Posio", href: "/doanh-nghiep/cntt/vnpt-posio" },
              { label: "VNPT-vnFace", href: "/doanh-nghiep/cntt/vnpt-vnface" },
              { label: "VNPT-eReceipt", href: "/doanh-nghiep/cntt/vnpt-ereceipt" },
            ],
          },
          {
            label: "Dịch vụ IDC của VNPT",
            children: [
              { label: "VNPT-CDN", href: "/doanh-nghiep/idc/vnpt-cdn" },
              { label: "VNPT-Cloud", href: "/doanh-nghiep/idc/vnpt-cloud" },
              { label: "VNPT-Colocation", href: "/doanh-nghiep/idc/vnpt-colocation" },
            ],
          },
          {
            label: "Giải pháp viễn thông",
            children: [
              { label: "VNPT-SD-WAN", href: "/doanh-nghiep/vt/vnpt-sdwan" },
              { label: "VNPT-VCC", href: "/doanh-nghiep/vt/vnpt-vcc" },
              { label: "Voice BrandName", href: "/doanh-nghiep/vt/voice-brandname" },
              { label: "Internet Leased Line", href: "/doanh-nghiep/vt/leased-line" },
              { label: "Dịch vụ MPLS", href: "/doanh-nghiep/vt/mpls" },
              { label: "Sip Trunking", href: "/doanh-nghiep/vt/sip-trunking" },
              { label: "1800/1900", href: "/doanh-nghiep/vt/1800-1900" },
            ],
          },
          {
            label: "Giải pháp IOT",
            children: [
              { label: "VNPT-iAlert", href: "/doanh-nghiep/iot/vnpt-ialert" },
              { label: "VNPT-Tracking", href: "/doanh-nghiep/iot/vnpt-tracking" },
              { label: "M2M", href: "/doanh-nghiep/iot/m2m" },
            ],
          },
          {
            label: "Chuyển đổi số",
            children: [
              {
                label: "Chính phủ điện tử",
                children: [
                  { label: "VNPT-iOffice", href: "/doanh-nghiep/cds/ioffice" },
                  { label: "VNPT-iGate", href: "/doanh-nghiep/cds/igate" },
                  { label: "VNPT-Portal", href: "/doanh-nghiep/cds/portal" },
                ],
              },
              {
                label: "Giáo dục điện tử",
                children: [
                  { label: "vnEDU", href: "/doanh-nghiep/cds/vnedu" },
                  { label: "Học bạ điện tử", href: "/doanh-nghiep/cds/hoc-ba-dien-tu" },
                ],
              },
              {
                label: "Y tế điện tử",
                children: [
                  { label: "VNPT HIS", href: "/doanh-nghiep/cds/vnpt-his" },
                ],
              },
              {
                label: "Doanh nghiệp",
                children: [
                  { label: "VNPT ERP", href: "/doanh-nghiep/cds/vnpt-erp" },
                  { label: "VNPT ASME", href: "/doanh-nghiep/cds/vnpt-asme" },
                ],
              },
            ],
          },
        ],
      },
    ],
  },
  {
    label: "Hỗ trợ khách hàng",
    children: [
      { label: "Câu hỏi thường gặp", href: "/ho-tro/faq" },
      { label: "Cửa hàng", href: "/ho-tro/cua-hang" },
      { label: "Chat online", href: "/ho-tro/chat" },
    ],
  },
];
