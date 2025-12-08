import { CodeframeHeaderBase } from "./CodeframeHeaderBase";
import { CodeframeHeaderContent } from "./CodeframeHeaderContent";
import { Question } from "../data/dummyCodeframe";

interface CodeframeHeaderProps {
  studyName?: string;
  view: "question" | "overall";
  onViewChange: (view: "question" | "overall") => void;
  selectedQuestion: number;
  onQuestionChange: (index: number) => void;
  questions: Question[];
  overallStats?: {
    totalQuestions: number;
    totalThemes: number;
    totalResponses: number;
  };
}

export const CodeframeHeader = ({
  studyName = "Codeframe Review",
  view,
  onViewChange,
  selectedQuestion,
  onQuestionChange,
  questions,
  overallStats,
}: CodeframeHeaderProps) => {
  const tabs = [
    {
      key: "question",
      text: "Question Level",
    },
    {
      key: "overall",
      text: "Overall Codeframe",
    },
  ]

  return (
    <>
      <CodeframeHeaderBase
        title={studyName}
        subtitle=""
        iconName="description"
        iconBgColor="#ecfdf5"
        iconColor="#059669"
        view={view}
        onViewChange={onViewChange}
        tabs={tabs}
        buttonText="Dashboard"
        buttonIcon="dashboard"
      />
      {(view === "question" || (view === "overall" && overallStats)) && (
        <CodeframeHeaderContent
          view={view}
          selectedQuestion={selectedQuestion}
          onQuestionChange={onQuestionChange}
          questions={questions}
          overallStats={overallStats}
        />
      )}
    </>
  )
}

