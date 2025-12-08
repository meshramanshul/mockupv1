import { SelectV2, Icon, TextV2, Flex } from "@stagwell-marketing-cloud/smc-components";
import { Question } from "../data/dummyCodeframe";

interface CodeframeHeaderContentProps {
  view: "question" | "overall";
  selectedQuestion?: number;
  onQuestionChange?: (index: number) => void;
  questions?: Question[];
  overallStats?: {
    totalQuestions: number;
    totalThemes: number;
    totalResponses: number;
  };
}

type QuestionOption = { value: string; label: string }

export const CodeframeHeaderContent = ({
  view,
  selectedQuestion = 0,
  onQuestionChange,
  questions = [],
  overallStats,
}: CodeframeHeaderContentProps) => {
  const questionOptions: QuestionOption[] = questions.map((q, idx) => ({
    value: idx.toString(),
    label: `Q${idx + 1}: ${q.text}`,
  }))

  const selectedQuestionOption = questionOptions.find(opt => opt.value === selectedQuestion.toString()) || questionOptions[0]

  return (
    <div style={{ 
      backgroundColor: "#f8fafc",
      padding: "0 32px 24px 32px",
    }}>
      <div style={{ maxWidth: "1400px", margin: "0 auto" }}>
        <div style={{
          backgroundColor: "white",
          borderRadius: "12px",
          padding: "24px",
          boxShadow: "0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)",
          border: "0.5px solid #e5e7eb",
        }}>
          {/* Question Level Content */}
          {view === "question" && onQuestionChange && (
            <Flex 
              direction="row" 
              align="center" 
              gap="x3"
            >
              <Icon name="help_outline" style={{ fontSize: "20px", color: "#64748b", flexShrink: 0 }} />
              <SelectV2<QuestionOption>
                value={selectedQuestionOption}
                onChange={(option) => {
                  const selected = Array.isArray(option) ? option[0] : option
                  if (selected) {
                    onQuestionChange(parseInt(selected.value))
                  }
                }}
                options={questionOptions}
                placeholder="Select a question"
                size="medium"
                style={{ maxWidth: "600px", flex: "1" }}
              />
            </Flex>
          )}

          {/* Overall Codeframe Stats */}
          {view === "overall" && overallStats && (
            <Flex 
              direction="row" 
              align="center" 
              gap="x6" 
              style={{ 
                flexWrap: "wrap"
              }}
            >
              <Flex direction="row" align="center" gap="x2" style={{ flexShrink: 0 }}>
                <Flex
                  direction="row"
                  align="center"
                  justify="center"
                  style={{
                    width: "36px",
                    height: "36px",
                    borderRadius: "8px",
                    backgroundColor: "#eff6ff",
                    color: "#3b82f6",
                    flexShrink: 0,
                  }}
                >
                  <Icon name="help_outline" style={{ fontSize: "18px" }} />
                </Flex>
                <Flex direction="column" style={{ minWidth: 0 }}>
                  <TextV2 variant="body3" style={{ color: "#64748b", fontSize: "12px" }}>
                    Questions
                  </TextV2>
                  <TextV2 variant="heading3" style={{ fontWeight: 600, color: "#0f172a" }}>
                    {overallStats.totalQuestions}
                  </TextV2>
                </Flex>
              </Flex>
              <Flex direction="row" align="center" gap="x2" style={{ flexShrink: 0 }}>
                <Flex
                  direction="row"
                  align="center"
                  justify="center"
                  style={{
                    width: "36px",
                    height: "36px",
                    borderRadius: "8px",
                    backgroundColor: "#ecfdf5",
                    color: "#059669",
                    flexShrink: 0,
                  }}
                >
                  <Icon name="auto_awesome" style={{ fontSize: "18px" }} />
                </Flex>
                <Flex direction="column" style={{ minWidth: 0 }}>
                  <TextV2 variant="body3" style={{ color: "#64748b", fontSize: "12px" }}>
                    Themes
                  </TextV2>
                  <TextV2 variant="heading3" style={{ fontWeight: 600, color: "#0f172a" }}>
                    {overallStats.totalThemes}
                  </TextV2>
                </Flex>
              </Flex>
              <Flex direction="row" align="center" gap="x2" style={{ flexShrink: 0 }}>
                <Flex
                  direction="row"
                  align="center"
                  justify="center"
                  style={{
                    width: "36px",
                    height: "36px",
                    borderRadius: "8px",
                    backgroundColor: "#fef3c7",
                    color: "#d97706",
                    flexShrink: 0,
                  }}
                >
                  <Icon name="comment" style={{ fontSize: "18px" }} />
                </Flex>
                <Flex direction="column" style={{ minWidth: 0 }}>
                  <TextV2 variant="body3" style={{ color: "#64748b", fontSize: "12px" }}>
                    Responses
                  </TextV2>
                  <TextV2 variant="heading3" style={{ fontWeight: 600, color: "#0f172a" }}>
                    {overallStats.totalResponses}
                  </TextV2>
                </Flex>
              </Flex>
            </Flex>
          )}
        </div>
      </div>
    </div>
  );
};

