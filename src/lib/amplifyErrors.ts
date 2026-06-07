export function toVietnameseAuthError(err: unknown): string {
  const anyErr = err as { name?: string; message?: string };
  const name = anyErr?.name ?? "";

  switch (name) {
    case "NotAuthorizedException":
      return "Email hoặc mật khẩu không đúng.";
    case "UserNotFoundException":
      return "Không tìm thấy tài khoản với email này.";
    case "UserNotConfirmedException":
      return "Tài khoản chưa được xác thực email. Vui lòng kiểm tra hộp thư và xác thực.";
    case "UsernameExistsException":
      return "Email này đã được đăng ký. Vui lòng dùng email khác hoặc đăng nhập.";
    case "InvalidPasswordException":
      return "Mật khẩu chưa đạt yêu cầu (tối thiểu 8 ký tự, có hoa/thường/số/ký tự đặc biệt).";
    case "PasswordResetRequiredException":
      return "Tài khoản yêu cầu đặt lại mật khẩu. Vui lòng dùng chức năng Quên mật khẩu.";
    case "CodeMismatchException":
      return "Mã xác thực không đúng. Vui lòng kiểm tra lại.";
    case "ExpiredCodeException":
      return "Mã xác thực đã hết hạn. Vui lòng yêu cầu mã mới.";
    case "LimitExceededException":
      return "Bạn đã thử quá nhiều lần. Vui lòng đợi một lúc rồi thử lại.";
    case "TooManyRequestsException":
      return "Hệ thống đang bận. Vui lòng thử lại sau ít phút.";
    case "InvalidParameterException":
      return "Dữ liệu nhập chưa hợp lệ. Vui lòng kiểm tra lại.";
    default:
      return anyErr?.message?.trim()
        ? anyErr.message
        : "Có lỗi xảy ra. Vui lòng thử lại.";
  }
}

