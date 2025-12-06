/**
 * Comprehensive Test Suite for AI Text Humanization Engine
 * Tests all core functionality including pattern detection, transformations, and quality metrics
 */

import { HumanizerEngine, HumanizationOptions } from '../lib/humanizer-engine';
import { AIPatternDetector } from '../lib/pattern-detector';
import { TransformationPipeline, TransformationContext } from '../lib/transformation-pipeline';
import { ConfidenceScoringEngine } from '../lib/confidence-scoring';

describe('HumanizerEngine', () => {
  let engine: HumanizerEngine;
  
  beforeEach(() => {
    engine = new HumanizerEngine();
  });

  describe('Core Humanization Functionality', () => {
    test('should successfully humanize basic AI-generated text', async () => {
      const aiText = "It is important to note that artificial intelligence utilizes comprehensive algorithms to facilitate optimization of various processes. Furthermore, these systems demonstrate substantial improvements in efficiency.";
      
      const result = await engine.humanize(aiText);
      
      expect(result.humanizedText).toBeDefined();
      expect(result.humanizedText).not.toBe(aiText);
      expect(result.confidence).toBeGreaterThan(0);
      expect(result.transformations).toBeInstanceOf(Array);
      expect(result.processingTime).toBeGreaterThan(0);
    });

    test('should preserve meaning while transforming text', async () => {
      const originalText = "The research demonstrates that machine learning algorithms can significantly improve data processing efficiency.";
      
      const result = await engine.humanize(originalText);
      
      // Check that key concepts are preserved
      expect(result.humanizedText.toLowerCase()).toContain('machine learning');
      expect(result.humanizedText.toLowerCase()).toContain('data');
      expect(result.metrics.semanticPreservation).toBeGreaterThan(0.7);
    });

    test('should handle different text styles appropriately', async () => {
      const academicText = "The methodology employed in this study demonstrates comprehensive analysis of the aforementioned variables.";
      
      const casualOptions: Partial<HumanizationOptions> = {
        style: 'casual',
        intensity: 'heavy'
      };
      
      const result = await engine.humanize(academicText);
      const casualResult = await new HumanizerEngine(casualOptions).humanize(academicText);
      
      expect(result.humanizedText).not.toBe(casualResult.humanizedText);
      expect(casualResult.humanizedText).toMatch(/\b(don't|can't|won't)\b/i); // Should contain contractions
    });

    test('should reject empty or invalid input', async () => {
      await expect(engine.humanize('')).rejects.toThrow('Input text cannot be empty');
      await expect(engine.humanize('   ')).rejects.toThrow('Input text cannot be empty');
    });

    test('should handle very short text appropriately', async () => {
      const shortText = "AI is good.";
      
      const result = await engine.humanize(shortText);
      
      expect(result.humanizedText).toBeDefined();
      expect(result.confidence).toBeGreaterThan(0);
    });

    test('should process long text efficiently', async () => {
      const longText = "It is important to note that artificial intelligence systems utilize comprehensive methodologies to facilitate the optimization of numerous processes. Furthermore, these sophisticated algorithms demonstrate substantial improvements in operational efficiency. Moreover, the implementation of such technologies consequently results in enhanced productivity across various organizational frameworks. Additionally, the systematic approach employed in these implementations ensures consistent and reliable outcomes.".repeat(5);
      
      const startTime = Date.now();
      const result = await engine.humanize(longText);
      const processingTime = Date.now() - startTime;
      
      expect(result.humanizedText).toBeDefined();
      expect(processingTime).toBeLessThan(30000); // Should complete within 30 seconds
      expect(result.transformations.length).toBeGreaterThan(5); // Should apply multiple transformations
    });
  });

  describe('Quality Metrics Validation', () => {
    test('should provide comprehensive quality metrics', async () => {
      const text = "Therefore, it is essential to understand that comprehensive analysis facilitates optimization of performance metrics.";
      
      const result = await engine.humanize(text);
      
      expect(result.metrics).toBeDefined();
      expect(result.metrics.readabilityScore).toBeGreaterThanOrEqual(0);
      expect(result.metrics.readabilityScore).toBeLessThanOrEqual(100);
      expect(result.metrics.aiDetectionRisk).toMatch(/^(low|medium|high)$/);
      expect(result.metrics.humanlikenessscore).toBeGreaterThanOrEqual(0);
      expect(result.metrics.humanlikenessscore).toBeLessThanOrEqual(1);
    });

    test('should show improvement in AI detection risk', async () => {
      const highRiskText = "It is important to note that furthermore, comprehensive analysis demonstrates that utilization of sophisticated methodologies facilitates optimization. Moreover, implementation consequently results in substantial improvements.";
      
      const result = await engine.humanize(highRiskText);
      
      expect(['low', 'medium']).toContain(result.metrics.aiDetectionRisk);
      expect(result.transformations.length).toBeGreaterThan(3);
    });
  });

  describe('Configuration Options', () => {
    test('should respect intensity settings', async () => {
      const text = "The comprehensive analysis demonstrates substantial optimization of methodological approaches.";
      
      const lightEngine = new HumanizerEngine({ intensity: 'light' });
      const heavyEngine = new HumanizerEngine({ intensity: 'heavy' });
      
      const lightResult = await lightEngine.humanize(text);
      const heavyResult = await heavyEngine.humanize(text);
      
      expect(heavyResult.transformations.length).toBeGreaterThan(lightResult.transformations.length);
    });

    test('should preserve technical terms when configured', async () => {
      const text = "The API endpoint utilizes OAuth authentication and JSON serialization for data transmission.";
      
      const preservingEngine = new HumanizerEngine({ maintainTechnicalTerms: true });
      const result = await preservingEngine.humanize(text);
      
      expect(result.humanizedText).toContain('API');
      expect(result.humanizedText).toContain('OAuth');
      expect(result.humanizedText).toContain('JSON');
    });
  });
});

describe('AIPatternDetector', () => {
  let detector: AIPatternDetector;
  
  beforeEach(() => {
    detector = new AIPatternDetector();
  });

  describe('Pattern Recognition', () => {
    test('should detect common AI writing patterns', async () => {
      const aiText = "It is important to note that furthermore, comprehensive analysis demonstrates substantial optimization. Moreover, implementation consequently facilitates enhanced performance.";
      
      const analysis = await detector.analyzeText(aiText);
      
      expect(analysis.overallRisk).toMatch(/^(medium|high|critical)$/);
      expect(analysis.detectedSignatures.length).toBeGreaterThan(0);
      expect(analysis.confidence).toBeGreaterThan(0.5);
    });

    test('should provide lower risk scores for human-like text', async () => {
      const humanText = "I think this approach works well. It's pretty straightforward and doesn't overcomplicate things. We've seen good results in similar situations.";
      
      const analysis = await detector.analyzeText(humanText);
      
      expect(analysis.overallRisk).toMatch(/^(low|medium)$/);
      expect(analysis.textCharacteristics.personalPronounUsage).toBeGreaterThan(0);
    });

    test('should identify specific AI signatures', async () => {
      const textWithPatterns = "It is important to note that utilization of comprehensive methodologies facilitates optimization.";
      
      const analysis = await detector.analyzeText(textWithPatterns);
      
      const formalTransitions = analysis.detectedSignatures.find(sig => 
        sig.signature.name === 'Formal Transition Overuse'
      );
      const aiBuzzwords = analysis.detectedSignatures.find(sig => 
        sig.signature.name === 'AI Buzzwords'
      );
      
      expect(formalTransitions || aiBuzzwords).toBeDefined();
    });
  });

  describe('Text Characteristics Analysis', () => {
    test('should analyze text characteristics accurately', async () => {
      const text = "This is a test sentence. This is another test sentence with more words. Short one.";
      
      const analysis = await detector.analyzeText(text);
      const characteristics = analysis.textCharacteristics;
      
      expect(characteristics.averageSentenceLength).toBeGreaterThan(0);
      expect(characteristics.vocabularyComplexity).toBeGreaterThan(0);
      expect(characteristics.sentenceVariation).toBeGreaterThan(0);
    });

    test('should provide actionable recommendations', async () => {
      const roboticText = "The system utilizes comprehensive algorithms to facilitate optimization of performance metrics. Furthermore, implementation demonstrates substantial improvements in efficiency.";
      
      const analysis = await detector.analyzeText(roboticText);
      
      expect(analysis.recommendations).toBeInstanceOf(Array);
      expect(analysis.recommendations.length).toBeGreaterThan(0);
      expect(analysis.recommendations[0]).toMatch(/\w+/); // Should contain meaningful text
    });
  });
});

describe('TransformationPipeline', () => {
  let pipeline: TransformationPipeline;
  
  beforeEach(() => {
    pipeline = new TransformationPipeline();
  });

  describe('Multi-layer Processing', () => {
    test('should apply multiple transformation layers', async () => {
      const text = "The comprehensive methodology facilitates substantial optimization of performance indicators.";
      const context: TransformationContext = {
        targetStyle: 'casual',
        intensity: 'medium',
        preserveTerms: [],
        userPreferences: {
          maintainFormality: false,
          addPersonalTouch: true,
          preserveTechnicalTerms: false,
          targetAudience: 'general',
          emotionalTone: 'engaging'
        }
      };
      
      const result = await pipeline.processText(text, context);
      
      expect(result.layerResults.length).toBeGreaterThan(0);
      expect(result.finalText).not.toBe(text);
      expect(result.totalTransformations).toBeGreaterThan(0);
      expect(result.overallConfidence).toBeGreaterThan(0);
    });

    test('should preserve semantic meaning across layers', async () => {
      const text = "Machine learning algorithms improve data processing efficiency through automated optimization techniques.";
      const context: TransformationContext = {
        targetStyle: 'professional',
        intensity: 'light',
        preserveTerms: ['machine learning', 'algorithms'],
        userPreferences: {
          maintainFormality: true,
          addPersonalTouch: false,
          preserveTechnicalTerms: true,
          targetAudience: 'business',
          emotionalTone: 'neutral'
        }
      };
      
      const result = await pipeline.processText(text, context);
      
      expect(result.finalText.toLowerCase()).toContain('machine learning');
      expect(result.finalText.toLowerCase()).toContain('algorithms');
      expect(result.qualityMetrics.semanticPreservation).toBeGreaterThan(0.7);
    });

    test('should generate quality improvement metrics', async () => {
      const text = "It is important to note that comprehensive analysis demonstrates optimization.";
      const context: TransformationContext = {
        targetStyle: 'casual',
        intensity: 'heavy',
        preserveTerms: [],
        userPreferences: {
          maintainFormality: false,
          addPersonalTouch: true,
          preserveTechnicalTerms: false,
          targetAudience: 'general',
          emotionalTone: 'positive'
        }
      };
      
      const result = await pipeline.processText(text, context);
      
      expect(result.qualityMetrics).toBeDefined();
      expect(result.qualityMetrics.readabilityImprovement).toBeDefined();
      expect(result.qualityMetrics.humanlikenessGain).toBeDefined();
      expect(result.qualityMetrics.aiRiskReduction).toBeGreaterThanOrEqual(0);
    });
  });
});

describe('ConfidenceScoringEngine', () => {
  let scoringEngine: ConfidenceScoringEngine;
  let patternDetector: AIPatternDetector;
  
  beforeEach(() => {
    scoringEngine = new ConfidenceScoringEngine();
    patternDetector = new AIPatternDetector();
  });

  describe('Confidence Calculation', () => {
    test('should calculate accurate confidence scores', async () => {
      const originalText = "It is important to note that comprehensive analysis facilitates optimization.";
      const transformedText = "I think this analysis really helps with optimization.";
      
      const pipelineResult = {
        originalText,
        finalText: transformedText,
        layerResults: [],
        overallConfidence: 0.8,
        totalTransformations: 5,
        processingTime: 1500,
        qualityMetrics: {
          readabilityImprovement: 0.2,
          humanlikenessGain: 0.3,
          semanticPreservation: 0.85,
          aiRiskReduction: 0.6,
          overallQuality: 0.75
        }
      };
      
      const detectionBefore = await patternDetector.analyzeText(originalText);
      const detectionAfter = await patternDetector.analyzeText(transformedText);
      
      const confidence = await scoringEngine.calculateConfidence(
        originalText,
        transformedText,
        pipelineResult,
        detectionBefore,
        detectionAfter
      );
      
      expect(confidence.overall).toBeGreaterThan(0);
      expect(confidence.overall).toBeLessThanOrEqual(1);
      expect(confidence.breakdown).toBeDefined();
      expect(confidence.factors.length).toBeGreaterThan(0);
      expect(confidence.reliability).toMatch(/^(high|medium|low)$/);
    });

    test('should provide detailed quality metrics', async () => {
      const originalText = "The comprehensive methodology demonstrates substantial optimization.";
      const transformedText = "This method shows great improvement.";
      
      const metrics = await scoringEngine.calculateQualityMetrics(
        originalText,
        transformedText,
        { processingTime: 1000, overallConfidence: 0.8 }
      );
      
      expect(metrics.readability).toBeDefined();
      expect(metrics.authenticity).toBeDefined();
      expect(metrics.preservation).toBeDefined();
      expect(metrics.effectiveness).toBeDefined();
      expect(metrics.overall.score).toBeGreaterThan(0);
      expect(metrics.overall.grade).toMatch(/^(excellent|very_good|good|fair|poor)$/);
    });
  });
});

describe('Integration Tests', () => {
  test('should handle complete end-to-end processing workflow', async () => {
    const aiText = "It is essential to understand that comprehensive analysis facilitates the optimization of various methodological approaches. Furthermore, the implementation of sophisticated algorithms consequently demonstrates substantial improvements in operational efficiency.";
    
    // Step 1: Pattern Detection
    const detector = new AIPatternDetector();
    const initialAnalysis = await detector.analyzeText(aiText);
    
    // Step 2: Humanization
    const engine = new HumanizerEngine({
      style: 'professional',
      intensity: 'medium',
      addPersonalTouches: true
    });
    const humanizationResult = await engine.humanize(aiText);
    
    // Step 3: Pipeline Processing
    const pipeline = new TransformationPipeline();
    const context: TransformationContext = {
      targetStyle: 'professional',
      intensity: 'medium',
      preserveTerms: [],
      userPreferences: {
        maintainFormality: false,
        addPersonalTouch: true,
        preserveTechnicalTerms: true,
        targetAudience: 'general',
        emotionalTone: 'engaging'
      }
    };
    const pipelineResult = await pipeline.processText(aiText, context);
    
    // Step 4: Final Analysis
    const finalAnalysis = await detector.analyzeText(humanizationResult.humanizedText);
    
    // Assertions
    expect(humanizationResult.humanizedText).not.toBe(aiText);
    expect(finalAnalysis.overallRisk).not.toBe('critical');
    expect(humanizationResult.confidence).toBeGreaterThan(50);
    expect(pipelineResult.qualityMetrics.semanticPreservation).toBeGreaterThan(0.6);
  });

  test('should maintain performance under load', async () => {
    const texts = [
      "Comprehensive analysis demonstrates optimization.",
      "Furthermore, implementation facilitates improvements.",
      "The methodology utilizes sophisticated algorithms.",
      "Substantial enhancements consequently result from optimization."
    ];
    
    const engine = new HumanizerEngine();
    const startTime = Date.now();
    
    const results = await Promise.all(
      texts.map(text => engine.humanize(text))
    );
    
    const totalTime = Date.now() - startTime;
    
    expect(results).toHaveLength(4);
    expect(results.every(r => r.confidence > 0)).toBe(true);
    expect(totalTime).toBeLessThan(15000); // Should complete within 15 seconds
  });

  test('should handle edge cases gracefully', async () => {
    const engine = new HumanizerEngine();
    
    // Test with minimal text
    const minimalResult = await engine.humanize("AI is good for business optimization.");
    expect(minimalResult.humanizedText).toBeDefined();
    
    // Test with repetitive text
    const repetitiveText = "The system is good. The system is very good. The system is extremely good.";
    const repetitiveResult = await engine.humanize(repetitiveText);
    expect(repetitiveResult.transformations.length).toBeGreaterThan(0);
    
    // Test with mixed content
    const mixedText = "According to research, 95% of users prefer this approach. Furthermore, it demonstrates substantial improvements in user satisfaction metrics.";
    const mixedResult = await engine.humanize(mixedText);
    expect(mixedResult.humanizedText).toContain('95%'); // Should preserve numbers
  });
});

describe('Error Handling', () => {
  test('should handle malformed input gracefully', async () => {
    const engine = new HumanizerEngine();
    
    // Test with special characters
    const specialCharsResult = await engine.humanize("The system utilizes @#$%^& special characters!");
    expect(specialCharsResult.humanizedText).toBeDefined();
    
    // Test with very long words
    const longWordText = "The supercalifragilisticexpialidocious methodology demonstrates optimization.";
    const longWordResult = await engine.humanize(longWordText);
    expect(longWordResult.humanizedText).toBeDefined();
  });

  test('should provide meaningful error messages', async () => {
    const engine = new HumanizerEngine();
    
    try {
      await engine.humanize('');
    } catch (error) {
      expect(error).toBeInstanceOf(Error);
      expect((error as Error).message).toContain('cannot be empty');
    }
  });
});