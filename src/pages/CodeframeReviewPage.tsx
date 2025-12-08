import { useState } from "react";
import { useParams } from "react-router-dom";
import { CodeframeHeader } from "../components/CodeframeHeader";
import { ThemeCard } from "../components/ThemeCard";
import { ResponsesPanel } from "../components/ResponsesPanel";
import { ChatPanel } from "../components/ChatPanel";
import { questionLevelData, overallCodeframe, Theme } from "../data/dummyCodeframe";
import { toastV2, Icon, TextV2, Flex, Bordered } from "@stagwell-marketing-cloud/smc-components";
import { projectStudies } from "../data/mockData";

const CodeframeReviewPage = () => {
  const { projectId, studyId } = useParams<{ projectId: string; studyId: string }>()
  
  // Get study name from route params
  const study = projectId && studyId ? projectStudies[projectId]?.find(s => s.id === studyId) : null
  const studyName = study?.name || "Codeframe Review"
  
  const [view, setView] = useState<"question" | "overall">("question");
  const [selectedQuestion, setSelectedQuestion] = useState(0);
  const [themes, setThemes] = useState<Theme[]>(questionLevelData[0].themes);
  const [selectedTheme, setSelectedTheme] = useState<Theme | null>(null);
  const [selectedResponse, setSelectedResponse] = useState<{ id: string; text: string }>();
  const [isChatCollapsed, setIsChatCollapsed] = useState(true);

  const handleViewChange = (newView: "question" | "overall") => {
    setView(newView);
    setSelectedTheme(null);
    if (newView === "overall") {
      setThemes(overallCodeframe.allThemes);
    } else {
      setThemes(questionLevelData[selectedQuestion].themes);
    }
  };

  const handleQuestionChange = (index: number) => {
    setSelectedQuestion(index);
    setSelectedTheme(null);
    setThemes(questionLevelData[index].themes);
  };

  const handleThemeSelect = (theme: Theme) => {
    setSelectedTheme(selectedTheme?.id === theme.id ? null : theme);
  };

  const handleRename = (themeId: string, newName: string) => {
    setThemes((prev) =>
      prev.map((t) => (t.id === themeId ? { ...t, name: newName } : t))
    );
    toastV2.success({
      message: `Theme renamed to "${newName}"`,
    });
  };

  const handleDelete = (themeId: string) => {
    setThemes((prev) => prev.filter((t) => t.id !== themeId));
    toastV2.error({
      message: "Theme and associated responses removed",
    });
  };

  const handleMerge = (themeId: string) => {
    toastV2.info({
      message: "Select another theme to merge with",
    });
  };

  const handleResponseClick = (responseId: string, responseText: string) => {
    setSelectedResponse({ id: responseId, text: responseText });
  };

  const handleCodeChange = (responseId: string, newCode: string) => {
    setThemes(themes.map(theme => ({
      ...theme,
      responses: theme.responses.map(response =>
        response.id === responseId ? { ...response, code: newCode } : response
      ),
    })));
    toastV2.success({
      message: "Response code has been updated successfully.",
    });
  };

  return (
    <Flex 
      direction="column" 
      flex="1" 
      style={{ 
        maxWidth: "1400px", 
        margin: "0 auto", 
        width: "100%",
        padding: "0",
        overflow: "hidden",
        backgroundColor: "#f8fafc",
        position: "relative",
      }}
    >
      {/* Codeframe Header - Sticky within content area */}
      <div style={{ position: "sticky", top: 0, zIndex: 10, backgroundColor: "#f8fafc" }}>
        <CodeframeHeader
          studyName={studyName}
          view={view}
          onViewChange={handleViewChange}
          selectedQuestion={selectedQuestion}
          onQuestionChange={handleQuestionChange}
          questions={questionLevelData}
          overallStats={{
            totalQuestions: overallCodeframe.totalQuestions,
            totalThemes: overallCodeframe.totalThemes,
            totalResponses: overallCodeframe.totalResponses,
          }}
        />
      </div>

      {/* Main Content */}
      <Flex 
        direction="column" 
        flex="1" 
        style={{ 
          padding: "32px",
          overflow: "hidden",
          height: "calc(100vh - 200px)",
          minHeight: "600px",
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: isChatCollapsed ? "380px 1fr 64px" : "380px 1fr 400px",
            gap: "24px",
            height: "100%",
          }}
        >
              {/* Left Panel - Themes */}
              <Bordered
                borderRadius="x4"
                borderWidth="half"
                style={{
                  backgroundColor: "white",
                  display: "flex",
                  flexDirection: "column",
                  overflow: "hidden",
                  boxShadow: "0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)",
                }}
              >
                <Flex
                  direction="row"
                  justify="space-between"
                  align="center"
                  style={{
                    padding: "16px 20px",
                    background: "linear-gradient(135deg, #1e293b 0%, #334155 100%)",
                    flexShrink: 0,
                    borderTopLeftRadius: "8px",
                    borderTopRightRadius: "8px",
                  }}
                >
                  <Flex direction="row" align="center" gap="x2">
                    <Icon name="auto_awesome" style={{ fontSize: "18px", color: "#22c55e" }} />
                    <TextV2 variant="heading3" style={{ fontWeight: 600, color: "white" }}>
                      Themes
                    </TextV2>
                    <TextV2 variant="body3" style={{ color: "#94a3b8", fontWeight: 500 }}>
                      ({themes.length})
                    </TextV2>
                  </Flex>
                </Flex>
                <div
                  style={{
                    flex: 1,
                    overflowY: "auto",
                    padding: "20px",
                    backgroundColor: "#fafafa",
                  }}
                >
                  <Flex direction="column" gap="x3">
                    {themes.length === 0 ? (
                      <Flex 
                        direction="column" 
                        align="center" 
                        justify="center" 
                        style={{ 
                          padding: "40px 20px",
                          color: "#94a3b8",
                          textAlign: "center"
                        }}
                      >
                        <Icon name="inbox" style={{ fontSize: "48px", marginBottom: "12px", opacity: 0.5 }} />
                        <TextV2 variant="body2" style={{ color: "#64748b" }}>
                          No themes found
                        </TextV2>
                      </Flex>
                    ) : (
                      themes.map((theme) => (
                        <ThemeCard
                          key={theme.id}
                          theme={theme}
                          isSelected={selectedTheme?.id === theme.id}
                          onSelect={() => handleThemeSelect(theme)}
                          onRename={handleRename}
                          onDelete={handleDelete}
                          onMerge={handleMerge}
                          onResponseClick={handleResponseClick}
                          onCodeChange={handleCodeChange}
                        />
                      ))
                    )}
                  </Flex>
                </div>
              </Bordered>

              {/* Middle Panel - Responses */}
              <ResponsesPanel
                selectedTheme={selectedTheme}
                onResponseClick={handleResponseClick}
              />

              {/* Right Panel - Chat */}
              <div style={{ height: "100%" }}>
                <ChatPanel 
                  selectedResponse={selectedResponse}
                  selectedQuestion={view === "question" ? {
                    text: questionLevelData[selectedQuestion].text,
                    themes: themes.map(t => ({ name: t.name, description: t.description }))
                  } : undefined}
                  isCollapsed={isChatCollapsed}
                  onToggleCollapse={() => setIsChatCollapsed(!isChatCollapsed)}
                />
              </div>
            </div>
          </Flex>
    </Flex>
  );
};

export default CodeframeReviewPage;
