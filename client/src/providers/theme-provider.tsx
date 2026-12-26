import React from "react";
import { ConfigProvider } from "antd";

function ThemeProvider({ children }: { children: React.ReactNode }) {
  return (
    <ConfigProvider
      theme={{
        token: {
          colorPrimary: "#0F3D3E",
          colorPrimaryHover: "#165557",
          colorPrimaryActive: "#0A292A",
          colorLink: "#0F3D3E",
          colorLinkHover: "#D4653E",
          colorSuccess: "#15803D",
          colorWarning: "#B45309",
          colorError: "#B91C1C",
          colorBgContainer: "#FFFFFF",
          colorBgLayout: "#F6F5F0",
          colorBorder: "#DDD9CE",
          colorText: "#14211E",
          colorTextSecondary: "#4B5C57",
          fontFamily: '"Plus Jakarta Sans", system-ui, -apple-system, sans-serif',
          borderRadius: 10,
          borderRadiusLG: 14,
          borderRadiusSM: 8,
          controlHeight: 42,
          controlOutline: "rgba(15, 61, 62, 0.14)",
          controlOutlineWidth: 2,
        },
        components: {
          Button: {
            controlHeight: 42,
            controlHeightLG: 46,
            controlHeightSM: 34,
            fontWeight: 600,
            primaryShadow: "0 2px 8px rgba(15, 61, 62, 0.18)",
            defaultBorderColor: "#DDD9CE",
            defaultColor: "#14211E",
          },
          Input: {
            controlHeight: 44,
            paddingInline: 14,
            activeBorderColor: "#0F3D3E",
            hoverBorderColor: "#9BA7A2",
          },
          InputNumber: {
            controlHeight: 44,
            activeBorderColor: "#0F3D3E",
            hoverBorderColor: "#9BA7A2",
          },
          Select: {
            controlHeight: 44,
            optionSelectedBg: "#E9F1F0",
            optionSelectedFontWeight: 600,
          },
          Table: {
            headerBg: "#F6F5F0",
            headerColor: "#4B5C57",
            rowHoverBg: "#FAF9F5",
            borderColor: "#EFECE4",
            headerSplitColor: "transparent",
          },
          Dropdown: {
            borderRadiusLG: 14,
            paddingBlock: 6,
            controlItemBgHover: "#F2F0E9",
          },
          Tag: {
            borderRadiusSM: 999,
          },
        },
      }}
    >
      {children}
    </ConfigProvider>
  );
}

export default ThemeProvider;
