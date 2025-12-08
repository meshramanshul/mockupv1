import { Theme, Sentiment } from "../data/dummyCodeframe";
import { Bordered, BadgeV2, TextV2, Flex, Icon } from "@stagwell-marketing-cloud/smc-components";

interface ResponsesPanelProps {
  selectedTheme: Theme | null;
  onResponseClick: (responseId: string, responseText: string) => void;
}

const sentimentConfig: Record<Sentiment, {
  icon: string;
  label: string;
  status: "success" | "danger" | "info";
}> = {
  positive: {
    icon: "thumb_up",
    label: "Positive",
    status: "success",
  },
  negative: {
    icon: "thumb_down",
    label: "Negative",
    status: "danger",
  },
  neutral: {
    icon: "remove",
    label: "Neutral",
    status: "info",
  },
};

export function ResponsesPanel({
  selectedTheme,
  onResponseClick
}: ResponsesPanelProps) {
  if (!selectedTheme) {
    return (
      <Bordered
        borderRadius="x4"
        borderWidth="base"
        style={{
          height: "100%",
          backgroundColor: "white",
          display: "flex",
          flexDirection: "column",
          overflow: "hidden",
        }}
      >
        <Flex
          direction="row"
          justify="space-between"
          align="center"
          style={{
            padding: "12px 16px",
            backgroundColor: "#1e293b",
            flexShrink: 0,
          }}
        >
          <TextV2 variant="label2" style={{ fontWeight: 500, color: "white" }}>
            Select a Theme
          </TextV2>
          <Icon name="list" style={{ fontSize: "16px", color: "#94a3b8" }} />
        </Flex>
        <Flex
          direction="column"
          align="center"
          justify="center"
          flex="1"
          gap="x4"
          style={{ 
            padding: "48px 24px",
            background: "linear-gradient(to bottom, #f8fafc 0%, #ffffff 100%)",
          }}
        >
          <Flex
            align="center"
            justify="center"
            style={{
              width: "80px",
              height: "80px",
              borderRadius: "50%",
              backgroundColor: "#f1f5f9",
              border: "0.5px solid #e2e8f0",
              marginBottom: "8px",
            }}
          >
            <Icon 
              name="chat_bubble_outline" 
              style={{ 
                fontSize: "40px", 
                color: "#64748b",
              }} 
            />
          </Flex>
          <Flex direction="column" align="center" gap="x2">
            <TextV2 
              variant="body1" 
              style={{ 
                color: "#334155",
                fontWeight: 500,
                fontSize: "16px",
              }}
            >
              Select a theme to view responses
            </TextV2>
            <TextV2 
              variant="body3" 
              style={{ 
                color: "#94a3b8",
                textAlign: "center",
                maxWidth: "280px",
                lineHeight: "1.5",
              }}
            >
              Choose a theme from the left panel to see all associated responses and their sentiment analysis
            </TextV2>
          </Flex>
        </Flex>
      </Bordered>
    );
  }

  return (
    <Bordered
      borderRadius="x4"
      borderWidth="half"
      style={{
        height: "100%",
        backgroundColor: "white",
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
      }}
    >
      <Flex
        direction="row"
        justify="space-between"
        align="center"
        style={{
          padding: "12px 16px",
          backgroundColor: "#1e293b",
          flexShrink: 0,
        }}
      >
        <TextV2 variant="label2" style={{ fontWeight: 500, color: "white" }}>
          {selectedTheme.name} ({selectedTheme.responses.length})
        </TextV2>
        <Icon name="list" style={{ fontSize: "16px", color: "#94a3b8" }} />
      </Flex>

      <div style={{ padding: "16px", borderBottom: "0.5px solid #f1f5f9", flexShrink: 0 }}>
        <Bordered
          borderRadius="x4"
          borderWidth="half"
          style={{
            padding: "12px",
            backgroundColor: "#f8fafc",
            borderColor: "#f1f5f9",
          }}
        >
          <TextV2 variant="body3" style={{ color: "#475569", lineHeight: "1.6", fontSize: "13px" }}>
            {selectedTheme.reasoning}
          </TextV2>
        </Bordered>
      </div>

      <div
        style={{
          flex: 1,
          overflowY: "auto",
          padding: "16px",
        }}
      >
        <Flex direction="column" gap="x3">
          {selectedTheme.responses.map((response) => {
            const sentiment = sentimentConfig[response.sentiment];
            return (
              <Bordered
                key={response.id}
                borderRadius="x2"
                borderWidth="base"
                style={{
                  padding: "12px",
                  backgroundColor: "#f8fafc",
                  borderColor: "#e2e8f0",
                  cursor: "pointer",
                  transition: "background-color 0.2s",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = "#f1f5f9";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = "#f8fafc";
                }}
                onClick={() => onResponseClick(response.id, response.text)}
              >
                <TextV2 variant="body2" style={{ color: "#334155", marginBottom: "8px" }}>
                  {response.text}
                </TextV2>
                <Flex direction="row" align="center" gap="x2">
                  <BadgeV2
                    label={sentiment.label}
                    status={sentiment.status}
                    startIcon={sentiment.icon}
                  />
                  <BadgeV2
                    label={response.code}
                    status="neutral"
                    style={{
                      fontFamily: "monospace",
                      backgroundColor: "white",
                      color: "#475569",
                      borderColor: "#e2e8f0",
                    }}
                  />
                </Flex>
              </Bordered>
            );
          })}
        </Flex>
      </div>
    </Bordered>
  );
}

