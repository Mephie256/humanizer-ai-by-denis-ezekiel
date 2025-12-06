/**
 * Component Tests for React Components
 * Tests the enhanced HeroSection and TextInput components
 */

import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import '@testing-library/jest-dom';
import HeroSection from '../app/components/HeroSection';
import TextInput from '../app/components/TextInput';

// Mock fetch for API calls
global.fetch = jest.fn();

const mockFetch = fetch as jest.MockedFunction<typeof fetch>;

describe('HeroSection Component', () => {
  beforeEach(() => {
    mockFetch.mockClear();
  });

  test('should render hero section with main elements', () => {
    render(<HeroSection />);
    
    expect(screen.getByText(/Transform AI Text into/i)).toBeInTheDocument();
    expect(screen.getByText(/Natural, Human-Like Writing/i)).toBeInTheDocument();
    expect(screen.getByText(/Make your AI-generated content sound authentic/i)).toBeInTheDocument();
  });

  test('should handle successful text processing', async () => {
    const user = userEvent.setup();
    
    // Mock successful API response
    mockFetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        success: true,
        data: {
          result: {
            originalText: 'Test input',
            humanizedText: 'Test output with human-like improvements',
            confidence: 85,
            transformations: ['Added personal touch', 'Simplified vocabulary'],
            processingTime: 1200
          },
          metrics: {
            wordCount: 8,
            characterCount: 45,
            readabilityScore: 78,
            aiRiskLevel: 'low',
            transformationsCount: 2,
            processingTime: '1.2s'
          }
        }
      })
    } as Response);

    render(<HeroSection />);
    
    const textArea = screen.getByPlaceholderText(/Enter your AI-generated text/i);
    const submitButton = screen.getByText(/Humanize Text Now/i);
    
    await user.type(textArea, 'Test AI-generated text that needs humanization');
    await user.click(submitButton);
    
    // Should show loading state
    expect(screen.getByText(/Processing.../i)).toBeInTheDocument();
    
    await waitFor(() => {
      expect(screen.getByText(/Test output with human-like improvements/i)).toBeInTheDocument();
    });
    
    // Should display confidence score
    expect(screen.getByText(/85%/)).toBeInTheDocument();
    
    // Should display metrics
    expect(screen.getByText(/8/)).toBeInTheDocument(); // Word count
    expect(screen.getByText(/LOW/)).toBeInTheDocument(); // AI risk level
  });

  test('should handle API errors gracefully', async () => {
    const user = userEvent.setup();
    
    // Mock API error
    mockFetch.mockResolvedValueOnce({
      ok: false,
      statusText: 'Server Error',
      json: async () => ({
        success: false,
        error: 'Processing failed due to server error'
      })
    } as Response);

    render(<HeroSection />);
    
    const textArea = screen.getByPlaceholderText(/Enter your AI-generated text/i);
    const submitButton = screen.getByText(/Humanize Text Now/i);
    
    await user.type(textArea, 'Test input text');
    await user.click(submitButton);
    
    await waitFor(() => {
      expect(screen.getByText(/Processing failed/i)).toBeInTheDocument();
    });
  });

  test('should save successful results to history', async () => {
    const user = userEvent.setup();
    
    // Mock successful processing
    mockFetch
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          success: true,
          data: {
            result: {
              humanizedText: 'Processed text',
              confidence: 80,
              transformations: ['test'],
              processingTime: 1000
            },
            metrics: {
              wordCount: 5,
              characterCount: 25,
              readabilityScore: 75,
              aiRiskLevel: 'low'
            }
          }
        })
      } as Response)
      // Mock history save
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({ success: true })
      } as Response);

    render(<HeroSection />);
    
    const textArea = screen.getByPlaceholderText(/Enter your AI-generated text/i);
    await user.type(textArea, 'Test input');
    await user.click(screen.getByText(/Humanize Text Now/i));
    
    await waitFor(() => {
      expect(screen.getByText(/Processed text/i)).toBeInTheDocument();
    });
    
    // Verify history API was called
    expect(mockFetch).toHaveBeenCalledWith('/api/history', expect.objectContaining({
      method: 'POST',
      headers: expect.objectContaining({
        'X-Session-Id': 'demo-session'
      })
    }));
  });
});

describe('TextInput Component', () => {
  const defaultProps = {
    placeholder: 'Enter your text here...',
    onSubmit: jest.fn(),
    buttonText: 'Process Text'
  };

  beforeEach(() => {
    defaultProps.onSubmit.mockClear();
  });

  test('should render input elements correctly', () => {
    render(<TextInput {...defaultProps} />);
    
    expect(screen.getByPlaceholderText('Enter your text here...')).toBeInTheDocument();
    expect(screen.getByText('Process Text')).toBeInTheDocument();
    expect(screen.getByText(/Paste your AI-generated text here/i)).toBeInTheDocument();
  });

  test('should handle text input and submission', async () => {
    const user = userEvent.setup();
    
    render(<TextInput {...defaultProps} />);
    
    const textArea = screen.getByPlaceholderText('Enter your text here...');
    const submitButton = screen.getByText('Process Text');
    
    // Initially button should be disabled
    expect(submitButton).toBeDisabled();
    
    // Type text to enable button
    await user.type(textArea, 'Test input text');
    expect(submitButton).toBeEnabled();
    
    // Submit form
    await user.click(submitButton);
    
    expect(defaultProps.onSubmit).toHaveBeenCalledWith('Test input text');
  });

  test('should show loading state during processing', () => {
    render(<TextInput {...defaultProps} isLoading={true} />);
    
    expect(screen.getByText(/Processing.../i)).toBeInTheDocument();
    expect(screen.getByText('Process Text')).toBeDisabled();
  });

  test('should display processing stage information', () => {
    render(
      <TextInput 
        {...defaultProps} 
        isLoading={true} 
        processingStage="Analyzing AI patterns..." 
      />
    );
    
    expect(screen.getByText(/Analyzing AI patterns.../i)).toBeInTheDocument();
  });

  test('should display error messages', () => {
    const errorMessage = 'Processing failed due to invalid input';
    
    render(<TextInput {...defaultProps} error={errorMessage} />);
    
    expect(screen.getByText(/Processing Error/i)).toBeInTheDocument();
    expect(screen.getByText(errorMessage)).toBeInTheDocument();
  });

  test('should display result with confidence score', () => {
    const result = 'This is the humanized result text that looks more natural.';
    const confidence = 87;
    
    render(
      <TextInput 
        {...defaultProps} 
        result={result}
        confidence={confidence}
      />
    );
    
    expect(screen.getByText(result)).toBeInTheDocument();
    expect(screen.getByText('87%')).toBeInTheDocument();
    expect(screen.getByText(/Confidence:/i)).toBeInTheDocument();
  });

  test('should display enhanced metrics', () => {
    const metrics = {
      wordCount: 15,
      characterCount: 85,
      readabilityScore: 78,
      aiRiskLevel: 'medium',
      transformationsCount: 5,
      processingTime: '2.1s'
    };
    
    render(
      <TextInput 
        {...defaultProps} 
        result="Test result"
        metrics={metrics}
      />
    );
    
    expect(screen.getByText('15')).toBeInTheDocument(); // Word count
    expect(screen.getByText('78')).toBeInTheDocument(); // Readability
    expect(screen.getByText('5')).toBeInTheDocument(); // Transformations
    expect(screen.getByText('MEDIUM')).toBeInTheDocument(); // AI risk
  });

  test('should handle copy functionality', async () => {
    const user = userEvent.setup();
    
    // Mock clipboard API
    Object.assign(navigator, {
      clipboard: {
        writeText: jest.fn().mockResolvedValue(undefined)
      }
    });
    
    render(<TextInput {...defaultProps} result="Text to copy" />);
    
    const copyButton = screen.getByText(/Copy Result/i);
    await user.click(copyButton);
    
    await waitFor(() => {
      expect(screen.getByText(/Copied Successfully!/i)).toBeInTheDocument();
    });
    
    expect(navigator.clipboard.writeText).toHaveBeenCalledWith('Text to copy');
  });

  test('should show different confidence score colors', () => {
    const { rerender } = render(
      <TextInput {...defaultProps} result="Test" confidence={95} />
    );
    
    let confidenceBadge = screen.getByText('95%');
    expect(confidenceBadge).toHaveClass('bg-green-100', 'text-green-800');
    
    rerender(<TextInput {...defaultProps} result="Test" confidence={75} />);
    confidenceBadge = screen.getByText('75%');
    expect(confidenceBadge).toHaveClass('bg-yellow-100', 'text-yellow-800');
    
    rerender(<TextInput {...defaultProps} result="Test" confidence={55} />);
    confidenceBadge = screen.getByText('55%');
    expect(confidenceBadge).toHaveClass('bg-red-100', 'text-red-800');
  });

  test('should prevent submission with empty input', async () => {
    const user = userEvent.setup();
    
    render(<TextInput {...defaultProps} />);
    
    const submitButton = screen.getByText('Process Text');
    
    // Button should be disabled with empty input
    expect(submitButton).toBeDisabled();
    
    // Type only whitespace
    const textArea = screen.getByPlaceholderText('Enter your text here...');
    await user.type(textArea, '   ');
    
    // Button should still be disabled
    expect(submitButton).toBeDisabled();
    
    expect(defaultProps.onSubmit).not.toHaveBeenCalled();
  });

  test('should display quick stats correctly', () => {
    render(<TextInput {...defaultProps} />);
    
    expect(screen.getByText(/500\+ texts processed today/i)).toBeInTheDocument();
    expect(screen.getByText(/98% success rate/i)).toBeInTheDocument();
  });

  test('should handle keyboard navigation', async () => {
    const user = userEvent.setup();
    
    render(<TextInput {...defaultProps} />);
    
    const textArea = screen.getByPlaceholderText('Enter your text here...');
    
    // Focus on textarea
    await user.click(textArea);
    expect(textArea).toHaveFocus();
    
    // Type text
    await user.type(textArea, 'Test keyboard input');
    
    // Tab to button
    await user.tab();
    const submitButton = screen.getByText('Process Text');
    expect(submitButton).toHaveFocus();
    
    // Press Enter to submit
    await user.keyboard('{Enter}');
    expect(defaultProps.onSubmit).toHaveBeenCalledWith('Test keyboard input');
  });
});

describe('Integration Tests', () => {
  test('should handle complete user workflow', async () => {
    const user = userEvent.setup();
    
    // Mock successful API response
    mockFetch
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          success: true,
          data: {
            result: {
              humanizedText: 'Great! This analysis really helps with optimization.',
              confidence: 88,
              transformations: ['Added personal touch', 'Simplified language'],
              processingTime: 1500
            },
            metrics: {
              wordCount: 10,
              characterCount: 52,
              readabilityScore: 82,
              aiRiskLevel: 'low',
              transformationsCount: 2
            }
          }
        })
      } as Response)
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({ success: true })
      } as Response);

    render(<HeroSection />);
    
    // 1. User enters AI-generated text
    const textArea = screen.getByPlaceholderText(/Enter your AI-generated text/i);
    await user.type(textArea, 'It is important to note that comprehensive analysis facilitates optimization.');
    
    // 2. User clicks submit
    const submitButton = screen.getByText(/Humanize Text Now/i);
    await user.click(submitButton);
    
    // 3. Loading state appears
    expect(screen.getByText(/Processing.../i)).toBeInTheDocument();
    
    // 4. Result appears with metrics
    await waitFor(() => {
      expect(screen.getByText(/Great! This analysis really helps with optimization./i)).toBeInTheDocument();
    });
    
    // 5. Confidence score and metrics are displayed
    expect(screen.getByText('88%')).toBeInTheDocument();
    expect(screen.getByText('10')).toBeInTheDocument(); // Word count
    expect(screen.getByText('LOW')).toBeInTheDocument(); // AI risk
    
    // 6. User can copy result
    const copyButton = screen.getByText(/Copy Result/i);
    expect(copyButton).toBeInTheDocument();
    
    // 7. Verify API calls were made correctly
    expect(mockFetch).toHaveBeenCalledWith('/api/humanize', expect.objectContaining({
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: expect.stringContaining('comprehensive analysis')
    }));
  });

  test('should handle error recovery workflow', async () => {
    const user = userEvent.setup();
    
    // First call fails
    mockFetch.mockRejectedValueOnce(new Error('Network error'));
    
    render(<HeroSection />);
    
    const textArea = screen.getByPlaceholderText(/Enter your AI-generated text/i);
    await user.type(textArea, 'Test input that will fail');
    
    await user.click(screen.getByText(/Humanize Text Now/i));
    
    // Error should be displayed
    await waitFor(() => {
      expect(screen.getByText(/Network error/i)).toBeInTheDocument();
    });
    
    // User can retry with successful response
    mockFetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        success: true,
        data: {
          result: {
            humanizedText: 'Successfully processed on retry',
            confidence: 75
          },
          metrics: { wordCount: 5 }
        }
      })
    } as Response);
    
    await user.click(screen.getByText(/Humanize Text Now/i));
    
    await waitFor(() => {
      expect(screen.getByText(/Successfully processed on retry/i)).toBeInTheDocument();
    });
  });
});