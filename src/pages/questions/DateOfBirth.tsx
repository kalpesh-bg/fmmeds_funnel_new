import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

// Common Components
import QuestionnaireLogo from "../questions/QuestionnaireLogo";
import PromoTopBar from "@/components/PromoTopBar";
import QuestionsFooter from "../questions/questions-footer";

// Context
import { QuestionnaireStepProps, useQuestionnaire } from "@/context/QuestionnaireContext";


export const DateOfBirth = ({ onNext }: QuestionnaireStepProps) => {
  // --- Global Data ---
  const {
    dobMonth,
    setDobMonth,
    dobDay,
    setDobDay,
    dobYear,
    setDobYear,
  } = useQuestionnaire();

  // --- Logic ---
  const handleContinue = () => {
    // Simple validation: ensure all fields are selected
    if (dobMonth && dobDay && dobYear) {
      onNext();
    }
  };

  // Helper arrays
  const days = Array.from({ length: 31 }, (_, i) => i + 1);
  const currentYear = new Date().getFullYear();
  // Generate years for users 18+ up to ~118 years old
  const years = Array.from({ length: 100 }, (_, i) => currentYear - 18 - i);

  // --- Render ---
  return (
    <div className="flex flex-col min-h-[100dvh] bg-[#EBF3FF]">
      <PromoTopBar />

      <main
        id="main-content"
        role="main"
        className="flex-grow flex flex-col px-4 step-12 justify-between"
      >
        <div className="mx-auto max-w-xl">
          <QuestionnaireLogo />

          {/* Progress Bar Track */}
          <div className="flex items-center justify-center w-full bg-blue-50 pb-3 md:pb-4">
            <div className="w-full max-w-xl h-2 md:h-3 bg-white rounded-full">
              <div
                className="h-full bg-primary rounded-full"
                style={{ width: "72%" }}
              ></div>
            </div>
          </div>

          {/* Header */}
          <div className="text-left mb-8 md:mb-4">
            <h1 className="text-2xl md:text-3xl font-semibold mb-4 md:mb-2 text-gray-900">
              Age matters to us, but in a <span className="text-primary">good way.</span>
            </h1>
            <p className="text-sm md:text-base text-black-300">
              The perfect dose depends on how your metabolism works at your age.
            </p>
            {/* Divider Line */}
            <div className="w-full h-px bg-slate-300/70 mb-4 mx-auto my-4" />
            <p className="text-sm md:text-base font-semibold text-black-300">
              We use your age to personalize your treatment for safer, more
              effective results.
            </p>
          </div>

          {/* Form */}
          <div className="mt-6">
            <div className="grid grid-cols-3 gap-3 md:gap-6 max-w-3xl mx-auto">
              {/* Month Select */}
              <div className="space-y-1 md:space-y-1">
                <Label htmlFor="dobMonth" className="text-sm md:text-base font-semibold">
                  &nbsp;&nbsp;Month
                </Label>
                <Select value={dobMonth} onValueChange={setDobMonth}>
                  <SelectTrigger
                    id="dobMonth"
                    className="h-12 md:h-14 text-sm md:text-base"
                  >
                    <SelectValue placeholder="MM" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="01" className="py-2">January</SelectItem>
                    <SelectItem value="02" className="py-2">February</SelectItem>
                    <SelectItem value="03" className="py-2">March</SelectItem>
                    <SelectItem value="04" className="py-2">April</SelectItem>
                    <SelectItem value="05" className="py-2">May</SelectItem>
                    <SelectItem value="06" className="py-2">June</SelectItem>
                    <SelectItem value="07" className="py-2">July</SelectItem>
                    <SelectItem value="08" className="py-2">August</SelectItem>
                    <SelectItem value="09" className="py-2">September</SelectItem>
                    <SelectItem value="10" className="py-2">October</SelectItem>
                    <SelectItem value="11" className="py-2">November</SelectItem>
                    <SelectItem value="12" className="py-2">December</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Day Select */}
              <div className="space-y-1 md:space-y-1">
                <Label htmlFor="dobDay" className="text-sm md:text-base font-semibold">
                  &nbsp;&nbsp;Day
                </Label>
                <Select value={dobDay} onValueChange={setDobDay}>
                  <SelectTrigger
                    id="dobDay"
                    className="h-12 md:h-14 text-sm md:text-base"
                  >
                    <SelectValue placeholder="DD" />
                  </SelectTrigger>
                  <SelectContent>
                    {days.map((day) => (
                      <SelectItem
                        key={day}
                        value={day.toString().padStart(2, "0")}
                        className="text-sm md:text-base py-2 md:py-3"
                      >
                        {day}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Year Select */}
              <div className="space-y-1 md:space-y-1">
                <Label htmlFor="dobYear" className="text-sm md:text-base font-semibold">
                  &nbsp;&nbsp;Year
                </Label>
                <Select value={dobYear} onValueChange={setDobYear}>
                  <SelectTrigger
                    id="dobYear"
                    className="h-12 md:h-14 text-sm md:text-base"
                  >
                    <SelectValue placeholder="YYYY" />
                  </SelectTrigger>
                  <SelectContent>
                    {years.map((year) => (
                      <SelectItem
                        key={year}
                        value={year.toString()}
                        className="text-sm md:text-base py-2 md:py-3"
                      >
                        {year}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="mt-auto">
          <div className="max-w-md m-auto px-4 md:px-0">
            <Button
              variant="questionnarieNext"
              size="lg"
              onClick={handleContinue}
              disabled={!dobMonth || !dobDay || !dobYear}
            >
              Next →
            </Button>
          </div>
        </div>
      </main>

      <QuestionsFooter />
    </div>
  );
};