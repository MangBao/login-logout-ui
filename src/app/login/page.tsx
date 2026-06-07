import { AuthLayout } from "@/components/auth/AuthLayout";
import { AuthCard } from "@/components/auth/AuthCard";

export default function LoginPage() {
  return (
    <AuthLayout
      title="Authentication"
      subtitle="Đăng nhập / đăng ký theo phong cách tối giản Nhật Bản — thẻ sắc nét, đổ bóng cực mịn, và chuyển cảnh trơn tru."
    >
      <AuthCard />
    </AuthLayout>
  );
}

