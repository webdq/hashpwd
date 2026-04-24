import { useState } from "react";
import { Button, Card, Flex, Input, Space, message } from "antd";
import bcrypt from "bcryptjs";
import { LockOutlined } from "@ant-design/icons";
import copy from "copy-to-clipboard";

export default function HashSection() {
  const [messageApi, contextHolder] = message.useMessage();
  const [pwdValue, setPwdValue] = useState("");
  const [hashValue, setHashValue] = useState("");

  const handleHash = () => {
    if (!pwdValue) {
      messageApi.info("请输入密码");
      return;
    }
    const hash = bcrypt.hashSync(pwdValue, 10);
    setHashValue(hash);
  };

  const handleCopy = async () => {
    await copy(hashValue);
    messageApi.success("已复制到剪贴板");
  };

  return (
    <>
      {contextHolder}

      <Card
        title={
          <>
            <LockOutlined /> 密码哈希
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
          <Input.TextArea placeholder="hash值" value={hashValue} rows={4} />

          <Flex style={{ gap: "10px" }}>
            <Button color="blue" variant="solid" block onClick={handleHash}>
              生成
            </Button>
            <Button color="orange" variant="solid" block onClick={handleCopy}>
              复制
            </Button>
          </Flex>
        </Space>
      </Card>
    </>
  );
}
