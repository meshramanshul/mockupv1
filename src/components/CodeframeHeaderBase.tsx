import { TabsV2, ButtonV2, Icon, TextV2, Flex } from "@stagwell-marketing-cloud/smc-components";
import { useNavigate } from "react-router-dom";

interface CodeframeHeaderBaseProps {
  title: string;
  subtitle: string;
  iconName?: string;
  iconBgColor?: string;
  iconColor?: string;
  view: "question" | "overall";
  onViewChange: (view: "question" | "overall") => void;
  tabs: Array<{ key: string; text: string }>;
  buttonText?: string;
  buttonIcon?: string;
  onButtonClick?: () => void;
}

export const CodeframeHeaderBase = ({
  title,
  subtitle,
  iconName = "description",
  iconBgColor = "#ecfdf5",
  iconColor = "#059669",
  view,
  onViewChange,
  tabs,
  buttonText = "Dashboard",
  buttonIcon = "dashboard",
  onButtonClick,
}: CodeframeHeaderBaseProps) => {
  const navigate = useNavigate();

  const handleButtonClick = () => {
    if (onButtonClick) {
      onButtonClick();
    } else {
      // Default navigation behavior
      const pathParts = window.location.pathname.split('/');
      const projectId = pathParts[2];
      const studyId = pathParts[4];
      if (projectId && studyId) {
        navigate(`/projects/${projectId}/studies/${studyId}`);
      } else {
        navigate("/projects");
      }
    }
  };

  return (
    <div style={{ 
      backgroundColor: "#f8fafc",
      padding: "24px 32px",
    }}>
      <div style={{ maxWidth: "1400px", margin: "0 auto" }}>
        {/* Main Card Container */}
        <div style={{
          backgroundColor: "white",
          borderRadius: "12px",
          padding: "24px",
          boxShadow: "0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)",
          border: "0.5px solid #e5e7eb"
        }}>
          {/* Main Header Row */}
          <Flex direction="row" align="center" justify="space-between" gap="x4" style={{ flexWrap: "wrap", minHeight: "48px" }}>
            {/* Left: Title Section */}
            <Flex direction="row" align="center" gap="x3" flex="1" style={{ minWidth: "300px" }}>
              <Flex
                direction="row"
                align="center"
                justify="center"
                style={{
                  width: "48px",
                  height: "48px",
                  borderRadius: "12px",
                  backgroundColor: iconBgColor,
                  color: iconColor,
                  flexShrink: 0,
                }}
              >
                <Icon name={iconName} style={{ fontSize: "24px" }} />
              </Flex>
              <Flex direction="column" gap="x1" style={{ minWidth: 0 }}>
                <TextV2 variant="heading2" style={{ fontWeight: 700, color: "#0f172a" }}>
                  {title}
                </TextV2>
                {subtitle && (
                  <TextV2 variant="body3" style={{ color: "#64748b" }}>
                    {subtitle}
                  </TextV2>
                )}
              </Flex>
            </Flex>

            {/* Right: Tabs and Button */}
            <Flex direction="row" align="center" gap="x3" style={{ flexShrink: 0 }}>
              <TabsV2
                variant="block"
                size="medium"
                tabs={tabs}
                selectedTabKey={view}
                onChange={(key) => onViewChange(key as "question" | "overall")}
              />
              <ButtonV2 
                variant="secondary" 
                size="medium" 
                startIcon={buttonIcon}
                aria-label={buttonText}
                title={buttonText}
                onClick={handleButtonClick}
                style={{ whiteSpace: "nowrap", flexShrink: 0 }}
              >
                {buttonText}
              </ButtonV2>
            </Flex>
          </Flex>
        </div>
      </div>
    </div>
  );
};

