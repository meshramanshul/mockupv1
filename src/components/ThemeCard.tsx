import { useState } from "react";
import { Bordered, BadgeV2, ButtonV2, Icon, Dialog, DropdownV2, InputV2, TextV2, Flex } from "@stagwell-marketing-cloud/smc-components";
import { Theme } from "../data/dummyCodeframe";

interface ThemeCardProps {
  theme: Theme;
  isSelected?: boolean;
  onSelect?: () => void;
  onRename: (themeId: string, newName: string) => void;
  onDelete: (themeId: string) => void;
  onMerge: (themeId: string) => void;
  onResponseClick: (responseId: string, responseText: string) => void;
  onCodeChange: (responseId: string, newCode: string) => void;
}

export const ThemeCard = ({
  theme,
  isSelected,
  onSelect,
  onRename,
  onDelete,
  onMerge,
  onResponseClick,
  onCodeChange
}: ThemeCardProps) => {
  const [editName, setEditName] = useState(theme.name);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [editingCodeId, setEditingCodeId] = useState<string | null>(null);
  const [editCode, setEditCode] = useState("");

  const handleRename = () => {
    onRename(theme.id, editName);
    setIsEditOpen(false);
  };

  const handleCodeEdit = (responseId: string, currentCode: string) => {
    setEditingCodeId(responseId);
    setEditCode(currentCode);
  };

  const handleCodeSave = () => {
    if (editingCodeId) {
      onCodeChange(editingCodeId, editCode);
      setEditingCodeId(null);
    }
  };

  const dropdownItems = [
    {
      key: "rename",
      itemType: "item" as const,
      text: "Rename",
      startIcon: "edit" as const,
      onClick: () => setIsEditOpen(true),
    },
    {
      key: "merge",
      itemType: "item" as const,
      text: "Merge",
      startIcon: "merge_type" as const,
      onClick: () => onMerge(theme.id),
    },
    {
      key: "divider",
      itemType: "divider" as const,
    },
    {
      key: "delete",
      itemType: "item" as const,
      text: "Delete",
      startIcon: "delete" as const,
      textColor: "danger" as const,
      onClick: () => setIsDeleteOpen(true),
    },
  ];

  return (
    <Bordered
      borderRadius="x4"
      borderWidth="half"
      style={{
        padding: "20px",
        backgroundColor: "white",
        cursor: "pointer",
        transition: "all 0.2s",
        borderColor: isSelected ? "#059669" : "#e2e8f0",
        boxShadow: isSelected ? "0 0 0 2px rgba(5, 150, 105, 0.2), 0 1px 2px 0 rgba(0, 0, 0, 0.05)" : "0 1px 2px 0 rgba(0, 0, 0, 0.05)",
        position: "relative",
      }}
      onMouseEnter={(e) => {
        if (!isSelected) {
          e.currentTarget.style.borderColor = "#cbd5e1";
          e.currentTarget.style.boxShadow = "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)";
        }
      }}
      onMouseLeave={(e) => {
        if (!isSelected) {
          e.currentTarget.style.borderColor = "#e2e8f0";
          e.currentTarget.style.boxShadow = "0 1px 2px 0 rgba(0, 0, 0, 0.05)";
        }
      }}
      onClick={onSelect}
    >
      {theme.type === "inductive" && (
        <div
          style={{
            position: "absolute",
            top: "12px",
            right: "12px",
            zIndex: 1,
          }}
        >
          <Icon name="auto_awesome" style={{ fontSize: "18px", color: "#22c55e" }} />
        </div>
      )}
      <Flex direction="row" justify="space-between" align="flex-start" gap="x3">
        <Flex direction="row" align="center" gap="x3" flex="1" style={{ minWidth: 0 }}>
          <TextV2 variant="body2" style={{ fontWeight: 600, fontSize: "15px", lineHeight: "1.5" }}>
            {theme.name}
          </TextV2>
          <BadgeV2 label={theme.responses.length.toString()} status="neutral" />
        </Flex>

        <div onClick={(e) => e.stopPropagation()}>
          <DropdownV2
            items={dropdownItems}
            size="medium"
            triggerAriaLabel="Theme actions"
          >
            <ButtonV2 variant="ghost" size="small" aria-label="More options">
              <Icon name="more_vert" />
            </ButtonV2>
          </DropdownV2>
        </div>
      </Flex>

      {/* Rename Dialog */}
      <Dialog
        isOpen={isEditOpen}
        onClose={() => setIsEditOpen(false)}
        title="Rename Theme"
        size="small"
        footerSlot={
          <>
            <ButtonV2 variant="tertiary" size="medium" onClick={() => setIsEditOpen(false)}>
              Cancel
            </ButtonV2>
            <ButtonV2 variant="primary" size="medium" onClick={handleRename}>
              Save
            </ButtonV2>
          </>
        }
      >
        <Flex direction="column" gap="x4">
          <TextV2 variant="body2" style={{ color: "#64748b" }}>
            Update the theme name below.
          </TextV2>
          <InputV2
            id="theme-name"
            name="theme-name"
            title="Theme Name"
            value={editName}
            onChange={setEditName}
          />
        </Flex>
      </Dialog>

      {/* Delete Dialog */}
      <Dialog
        isOpen={isDeleteOpen}
        onClose={() => setIsDeleteOpen(false)}
        title="Delete Theme"
        size="small"
        footerSlot={
          <>
            <ButtonV2 variant="tertiary" size="medium" onClick={() => setIsDeleteOpen(false)}>
              Cancel
            </ButtonV2>
            <ButtonV2 variant="primary" size="medium" onClick={() => onDelete(theme.id)}>
              Delete
            </ButtonV2>
          </>
        }
      >
        <TextV2 variant="body2" style={{ color: "#64748b" }}>
          Are you sure you want to delete "{theme.name}"? This will remove all associated responses.
        </TextV2>
      </Dialog>

      {/* Code Edit Dialog */}
      <Dialog
        isOpen={editingCodeId !== null}
        onClose={() => setEditingCodeId(null)}
        title="Edit Response Code"
        size="small"
        footerSlot={
          <>
            <ButtonV2 variant="tertiary" size="medium" onClick={() => setEditingCodeId(null)}>
              Cancel
            </ButtonV2>
            <ButtonV2 variant="primary" size="medium" onClick={handleCodeSave}>
              Save Code
            </ButtonV2>
          </>
        }
      >
        <Flex direction="column" gap="x4">
          <TextV2 variant="body2" style={{ color: "#64748b" }}>
            Update or remove the code for this response.
          </TextV2>
          <InputV2
            id="response-code"
            name="response-code"
            title="Code"
            value={editCode}
            onChange={setEditCode}
            placeholder="Enter code (e.g., Q1_1)"
          />
        </Flex>
      </Dialog>
    </Bordered>
  );
};

