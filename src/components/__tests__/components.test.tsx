import { describe, expect, it } from "vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { AppProviders } from "@/components/providers/AppProviders";
import { BenefitCalculator } from "@/components/calculator/BenefitCalculator";
import { FaqSection } from "@/components/sections/FaqSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";

function renderWithProviders(ui: React.ReactNode) {
  return render(
    <MemoryRouter>
      <AppProviders>{ui}</AppProviders>
    </MemoryRouter>,
  );
}

describe("VK GOLD Interactive Components", () => {
  it("updates BenefitCalculator live and displays settlement shortfall when settlement exceeds new loan", async () => {
    renderWithProviders(<BenefitCalculator locale="en" />);

    expect(screen.getByTestId("calc-primary-result")).toHaveTextContent("38,000");

    const newLoanInput = screen.getByLabelText("Estimated New Eligible Loan Amount");
    fireEvent.change(newLoanInput, { target: { value: "60000" } });

    expect(screen.getByText("Estimated Settlement Shortfall")).toBeInTheDocument();
    await waitFor(
      () => {
        expect(screen.getByTestId("calc-primary-result")).toHaveTextContent("22,000");
      },
      { timeout: 1500 },
    );
  });

  it("hides TestimonialsSection completely when verifiedTestimonials is empty", () => {
    const { container } = renderWithProviders(
      <TestimonialsSection locale="en" items={[]} />);
    expect(container.firstChild).toBeNull();
  });

  it("renders TestimonialsSection carousel when verified items are explicitly provided", () => {
    renderWithProviders(
      <TestimonialsSection
        locale="en"
        items={[
          {
            id: "t1",
            customerName: "Verified Client",
            location: "Chennai",
            serviceUsed: "Gold Loan Redemption",
            quoteEn: "Clear explanation of closure balance before proceeding.",
            quoteTa: "தெளிவான விளக்கம் கிடைத்தது.",
          },
        ]}
      />);

    expect(screen.getByText(/Clear explanation of closure balance/i)).toBeInTheDocument();
  });

  it("filters FAQ items cleanly in Tamil", () => {
    renderWithProviders(<FaqSection locale="ta" searchable={true} />);

    const searchInput = screen.getByRole("searchbox");
    fireEvent.change(searchInput, { target: { value: "வட்டி" } });

    expect(
      screen.getByText("குறைந்த வட்டி விகிதம் உறுதியாகக் கிடைக்குமா?"),
    ).toBeInTheDocument();
  });
});
