import { useState } from "react";
import { Alert, Button, Card, Input, Space, message } from "antd";
import bcrypt from "bcryptjs";
import { KeyOutlined } from "@ant-design/icons";

export default function VerifySection() {
  const [messageApi, contextHolder] = message.useMessage();
  const [pwdValue, setPwdValue] = useState("");
  const [hashValue, setHashValue] = useState("");
  const [valid, setValid] = useState<boolean | null>(null);

  const handleVerify = () => {
    if (!pwdValue) {
      messageApi.info("请输入密码");
      return;
    }
    if (!hashValue) {
      messageApi.info("请输入哈希值");
      return;
    }
    const isValid = bcrypt.compareSync(pwdValue, hashValue);
    setValid(isValid);
  };

  return (
    <>
      {contextHolder}

      <Card
        title={
          <>
            <KeyOutlined /> 密码验证
          </>
        }
        size="small"
      >
        <Space vertical size="medium" style={{ width: "100%" }}>
          <Input
            placeholder="请输入密码"
            value={pwdValue}
            allowClear
            onChange={(e) => setPwdValue(e.target.value)}
          />
          <Input.TextArea
            placeholder="hash值"
            value={hashValue}
            allowClear
            rows={4}
            onChange={(e) => setHashValue(e.target.value)}
          />
          <Button color="green" variant="solid" block onClick={handleVerify}>
            验证
          </Button>

          {valid === true && <Alert title="验证成功" type="success" showIcon />}
          {valid === false && <Alert title="验证失败" type="error" showIcon />}
        </Space>
      </Card>
    </>
  );
}
