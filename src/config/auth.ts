"use client";

import { Amplify } from "aws-amplify";

// Cấu hình AWS Cognito cho Amplify Auth (SDK v6)
// Bạn chỉ cần điền 2 giá trị này từ output Terraform:
// - userPoolId
// - userPoolClientId
Amplify.configure({
  Auth: {
    Cognito: {
      // Lấy từ Terraform output: terraform output user_pool_id
      userPoolId: "ap-southeast-1_IdS1ocAP8",
      // Lấy từ Terraform output: terraform output client_id
      userPoolClientId: "kjupdd539rt28bvr8h7f4nqe5",
    },
  },
});

