import React from 'react';
import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import EmiCalculator from './EmiCalculator';

describe('EmiCalculator Component', () => {
  it('renders with default loan calculation values', () => {
    render(<EmiCalculator initialPrice={150000} bikeName="Xpulse 200 4V" />);

    expect(screen.getByRole('region', { name: /vehicle emi calculator/i })).toBeInTheDocument();
    expect(screen.getByText('Xpulse 200 4V')).toBeInTheDocument();
    expect(screen.getByText(/estimated monthly emi/i)).toBeInTheDocument();
    expect(screen.getByText(/principal loan amount/i)).toBeInTheDocument();
    expect(screen.getByText(/total interest payable/i)).toBeInTheDocument();
    expect(screen.getByText(/total amount payable/i)).toBeInTheDocument();
  });

  it('updates tenure when quick tenure button is clicked', () => {
    const handleCalculate = vi.fn();
    render(<EmiCalculator initialPrice={100000} onCalculate={handleCalculate} />);

    // Click 12 Months tenure option
    const tenure12Btn = screen.getByRole('button', { name: '12 Mo' });
    fireEvent.click(tenure12Btn);

    expect(handleCalculate).toHaveBeenCalledWith(
      expect.objectContaining({
        tenureMonths: 12,
        isValid: true
      })
    );
  });

  it('updates down payment when quick percentage button is clicked', () => {
    const handleCalculate = vi.fn();
    render(<EmiCalculator initialPrice={100000} onCalculate={handleCalculate} />);

    // Click 50% Down Payment
    const dp50Btn = screen.getByRole('button', { name: '50%' });
    fireEvent.click(dp50Btn);

    expect(handleCalculate).toHaveBeenLastCalledWith(
      expect.objectContaining({
        downPayment: 50000,
        loanAmount: 50000
      })
    );
  });

  it('resets calculation to defaults when reset button is pressed', () => {
    render(<EmiCalculator initialPrice={100000} />);

    // Change to 12 months
    const tenure12Btn = screen.getByRole('button', { name: '12 Mo' });
    fireEvent.click(tenure12Btn);

    // Click Reset button
    const resetBtn = screen.getByRole('button', { name: /reset/i });
    fireEvent.click(resetBtn);

    // Verify 36 Mo default button exists
    expect(screen.getByRole('button', { name: '36 Mo' })).toBeInTheDocument();
  });

  it('displays mandatory legal indicative disclaimer', () => {
    render(<EmiCalculator initialPrice={100000} />);

    expect(
      screen.getByText(/indicative estimate:/i)
    ).toBeInTheDocument();
  });

  it('updates calculation when vehicle price input is changed manually', () => {
    const handleCalculate = vi.fn();
    render(<EmiCalculator initialPrice={100000} onCalculate={handleCalculate} />);

    const priceInput = screen.getByLabelText(/vehicle price/i);
    fireEvent.change(priceInput, { target: { value: '200000' } });

    expect(handleCalculate).toHaveBeenLastCalledWith(
      expect.objectContaining({
        vehiclePrice: 200000,
        isValid: true
      })
    );
  });

  it('handles zero interest rate scheme correctly', () => {
    const handleCalculate = vi.fn();
    render(<EmiCalculator initialPrice={120000} onCalculate={handleCalculate} />);

    // Click 0% Zero Interest button
    const zeroRateBtn = screen.getByRole('button', { name: /0% zero interest/i });
    fireEvent.click(zeroRateBtn);

    expect(handleCalculate).toHaveBeenLastCalledWith(
      expect.objectContaining({
        annualInterestRate: 0,
        totalInterest: 0,
        isValid: true
      })
    );
  });

  it('handles 100% full down payment (no loan) correctly', () => {
    const handleCalculate = vi.fn();
    render(<EmiCalculator initialPrice={100000} onCalculate={handleCalculate} />);

    // Click 100% (No Loan)
    const fullDpBtn = screen.getByRole('button', { name: /100% \(no loan\)/i });
    fireEvent.click(fullDpBtn);

    expect(handleCalculate).toHaveBeenLastCalledWith(
      expect.objectContaining({
        downPayment: 100000,
        loanAmount: 0,
        monthlyEmi: 0,
        totalInterest: 0,
        totalAmountPayable: 0,
        isValid: true
      })
    );
  });

  it('adjusts down payment via range slider', () => {
    const handleCalculate = vi.fn();
    render(<EmiCalculator initialPrice={100000} onCalculate={handleCalculate} />);

    const dpSlider = screen.getByLabelText(/adjust down payment amount/i);
    fireEvent.change(dpSlider, { target: { value: '40000' } });

    expect(handleCalculate).toHaveBeenLastCalledWith(
      expect.objectContaining({
        downPayment: 40000,
        loanAmount: 60000,
        isValid: true
      })
    );
  });

  it('adjusts interest rate via range slider', () => {
    const handleCalculate = vi.fn();
    render(<EmiCalculator initialPrice={100000} onCalculate={handleCalculate} />);

    const rateSlider = screen.getByLabelText(/adjust interest rate/i);
    fireEvent.change(rateSlider, { target: { value: '12' } });

    expect(handleCalculate).toHaveBeenLastCalledWith(
      expect.objectContaining({
        annualInterestRate: 12,
        isValid: true
      })
    );
  });

  it('handles invalid or zero vehicle price safely without crashing', () => {
    render(<EmiCalculator initialPrice={100000} />);

    const priceInput = screen.getByLabelText(/vehicle price/i);
    fireEvent.change(priceInput, { target: { value: '0' } });

    expect(screen.getByText('Vehicle price must be greater than ₹0.')).toBeInTheDocument();
  });
});
