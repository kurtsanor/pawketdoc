import { Button } from "@/shared/components/button";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { createPortal } from "react-dom";

type ChoiceInfo = {
  name: string;
  type: ButtonHTMLAttributes<HTMLButtonElement>["type"];
  styleclass?: string;
  callback?: () => void;
};
type FixedChoices =
  | "yesNo"
  | "yesNoReverse"
  | "acceptDeny"
  | "acceptDenyReverse"
  | "okCancel"
  | "okCancelReverse";

export type ChoiceTitles = FixedChoices | ChoiceInfo[];

export type ConfirmationBoxProps = {
  title: string;
  content: string | ReactNode;

  choiceTitles: ChoiceTitles;

  setDialogVisibility: (arg0: boolean) => void;

  // Injected only if choiceTitles
  whenAccepted?: () => void;
  whenDeclined?: () => void;

  isAcceptDisabled?: boolean;
};

const COMMON_CHOICES: { [key in FixedChoices]: ChoiceInfo[] } = {
  // TODO: Accept buttons rely on the default styling colours of button.tsx to
  // decoarate a submit button. I would avoid pasting the entire base from it,
  // perhaps just the colour.

  // TODO: The default style of button.tsx should REALLY be white with zinc text
  // (or even just a blank background). So many buttons that override the current
  // defaults often make them white.

  // TODO: hover:bg-red-500 does not get applied probably due to some utility
  // prioritisation conflict (button.tsx's baseStyles has one).

  yesNo: [
    { name: "Yes", type: "submit" },
    {
      name: "No",
      type: "button",
      styleclass: "!bg-red-400 !hover:bg-red-500 !text-white",
    },
  ],

  yesNoReverse: [
    {
      name: "Yes",
      type: "submit",
      styleclass: "!bg-red-400 !hover:bg-red-500 !text-white",
    },
    { name: "No", type: "button" },
  ],

  acceptDeny: [
    { name: "Accept", type: "submit" },
    {
      name: "Deny",
      type: "button",
      styleclass: "!bg-red-400 !hover:bg-red-500 !text-white",
    },
  ],

  acceptDenyReverse: [
    {
      name: "Accept",
      type: "submit",
      styleclass: "!bg-red-400 !hover:bg-red-500 !text-white",
    },
    { name: "Deny", type: "button" },
  ],

  okCancel: [
    { name: "Okay", type: "submit" },
    {
      name: "Cancel",
      type: "button",
      styleclass: "!bg-white !text-zinc700 !border !border-neutral-200",
    },
  ],

  okCancelReverse: [
    {
      name: "Okay",
      type: "submit",
      styleclass: "!bg-white !text-zinc700 !border !border-neutral-200",
    },
    { name: "Cancel", type: "button" },
  ],
};

const mapChoicesToButtons = (
  choices: ChoiceInfo[],
  setDialogVisibility: (arg0: boolean) => void,
  isAcceptDisabled = false,
) => {
  return (
    <>
      {choices.map((choicePair, index) => (
        <Button
          key={choicePair.name}
          type={choicePair.type ?? "submit"}
          className={choicePair.styleclass}
          disabled={index === 0 && isAcceptDisabled}
          onClick={() => {
            if (index === 0 && isAcceptDisabled) return;

            setDialogVisibility(false);

            if (choicePair.callback) {
              choicePair.callback();
            }
          }}
        >
          {choicePair.name}
        </Button>
      ))}
    </>
  );
};

const injectCallbacksToFixedChoices = (
  fixedChoices: FixedChoices,
  setDialogVisibility: (arg0: boolean) => void,
  whenAccepted?: () => void,
  whenDenied?: () => void,
  isAcceptDisabled = false,
) => {
  const choiceBag = [...COMMON_CHOICES[fixedChoices]];

  choiceBag[0].callback = whenAccepted;
  choiceBag[1].callback = whenDenied;

  return mapChoicesToButtons(
    choiceBag,
    setDialogVisibility,
    isAcceptDisabled,
  );
};

export const ConfirmationBox = ({
  title = "Default Title",
  content = "Default Content",
  choiceTitles = "okCancel",
  setDialogVisibility = () => {},
  whenAccepted = () => {},
  whenDeclined = () => {},
  isAcceptDisabled = false,
}: ConfirmationBoxProps) => {
  const displayableContent =
    typeof content === "string" ? <p>{content}</p> : content;

  return createPortal(
    <div className="z-50 fixed inset-0 w-full h-full bg-black/20 flex items-center justify-center transition-opacity">
      <div className="dialog flex flex-col p-6 gap-1 flex-shrink bg-white text-black font-medium shadow-lg rounded-md transition-colors">
        <h1 className="text-2xl text-left">{title}</h1>

        <div className="flex-grow py-3 text-left w-full">
          {displayableContent}
        </div>

        <hr className="border-gray-200 pb-4" />

        <div className="flex-shrink flex flex-row gap-x-2">
          <div className="flex-grow" />

          {typeof choiceTitles === "string"
            ? injectCallbacksToFixedChoices(
                choiceTitles,
                setDialogVisibility,
                whenAccepted,
                whenDeclined,
                isAcceptDisabled,
              )
            : mapChoicesToButtons(
                choiceTitles,
                setDialogVisibility,
                isAcceptDisabled,
              )}
        </div>
      </div>
    </div>,
    document.body,
  );
};
