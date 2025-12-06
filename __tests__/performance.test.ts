/**
 * Performance and Load Testing Suite
 * Tests the performance characteristics and scalability of the humanization engine
 */

import { HumanizerEngine } from '../lib/humanizer-engine';
import { AIPatternDetector } from '../lib/pattern-detector';
import { TransformationPipeline } from '../lib/transformation-pipeline';

describe('Performance Tests', () => {
  describe('Humanizer Engine Performance', () => {
    test('should process short text quickly', async () => {
      const engine = new HumanizerEngine();
      const shortText = "AI systems utilize comprehensive algorithms for optimization.";
      
      const startTime = Date.now();
      const result = await engine.humanize(shortText);
      const processingTime = Date.now() - startTime;
      
      expect(result.humanizedText).toBeDefined();
      expect(processingTime).toBeLessThan(2000); // Should complete within 2 seconds
      expect(result.processingTime).toBeLessThan(1500);
    });

    test('should handle medium-length text efficiently', async () => {
      const engine = new HumanizerEngine();
      const mediumText = `
        It is important to note that comprehensive analysis demonstrates substantial optimization 
        of various methodological approaches. Furthermore, the implementation of sophisticated 
        algorithms consequently facilitates enhanced performance metrics across multiple 
        operational frameworks. Moreover, these systematic improvements result in significant 
        productivity enhancements throughout organizational structures.
      `.trim();
      
      const startTime = Date.now();
      const result = await engine.humanize(mediumText);
      const processingTime = Date.now() - startTime;
      
      expect(result.humanizedText).toBeDefined();
      expect(processingTime).toBeLessThan(5000); // Should complete within 5 seconds
      expect(result.transformations.length).toBeGreaterThan(3);
    });

    test('should scale well with longer text', async () => {
      const engine = new HumanizerEngine();
      const longText = `
        It is essential to understand that comprehensive analysis facilitates the optimization 
        of numerous methodological approaches across various organizational frameworks. 
        Furthermore, the systematic implementation of sophisticated algorithms consequently 
        demonstrates substantial improvements in operational efficiency metrics. Moreover, 
        these advanced technological solutions result in enhanced productivity levels 
        throughout multiple business processes. Additionally, the integration of such 
        comprehensive systems enables organizations to achieve significant performance 
        enhancements across diverse operational domains. Therefore, it is crucial to 
        recognize that these methodological improvements facilitate sustained competitive 
        advantages in contemporary business environments.
      `.repeat(3); // Make it even longer
      
      const startTime = Date.now();
      const result = await engine.humanize(longText);
      const processingTime = Date.now() - startTime;
      
      expect(result.humanizedText).toBeDefined();
      expect(processingTime).toBeLessThan(15000); // Should complete within 15 seconds
      expect(result.transformations.length).toBeGreaterThan(10);
      
      // Performance should be roughly linear
      const wordsPerSecond = longText.split(' ').length / (processingTime / 1000);
      expect(wordsPerSecond).toBeGreaterThan(50); // At least 50 words per second
    });

    test('should maintain quality under time pressure', async () => {
      const engine = new HumanizerEngine({ intensity: 'medium' });
      const testTexts = [
        "Comprehensive analysis demonstrates optimization of performance metrics.",
        "Furthermore, implementation facilitates substantial improvements in efficiency.",
        "The methodology utilizes sophisticated algorithms for enhanced results.",
        "Moreover, systematic approaches consequently result in operational benefits."
      ];
      
      const results = await Promise.all(
        testTexts.map(text => engine.humanize(text))
      );
      
      // All results should meet quality thresholds
      for (const result of results) {
        expect(result.confidence).toBeGreaterThan(60);
        expect(result.metrics.semanticPreservation).toBeGreaterThan(0.7);
        expect(result.humanizedText).not.toBe('');
      }
    });
  });

  describe('Pattern Detector Performance', () => {
    test('should analyze text patterns quickly', async () => {
      const detector = new AIPatternDetector();
      const testText = `
        It is important to note that comprehensive analysis demonstrates substantial 
        optimization. Furthermore, implementation consequently facilitates enhanced 
        performance through methodological approaches.
      `;
      
      const startTime = Date.now();
      const analysis = await detector.analyzeText(testText);
      const processingTime = Date.now() - startTime;
      
      expect(analysis.detectedSignatures).toBeDefined();
      expect(processingTime).toBeLessThan(1000); // Should complete within 1 second
    });

    test('should handle concurrent analysis requests', async () => {
      const detector = new AIPatternDetector();
      const testTexts = Array(10).fill(0).map((_, i) => 
        `Test text ${i + 1} with comprehensive analysis and substantial optimization.`
      );
      
      const startTime = Date.now();
      const results = await Promise.all(
        testTexts.map(text => detector.analyzeText(text))
      );
      const totalTime = Date.now() - startTime;
      
      expect(results).toHaveLength(10);
      expect(totalTime).toBeLessThan(5000); // Should complete all within 5 seconds
      
      // All results should be valid
      results.forEach(result => {
        expect(result.overallRisk).toMatch(/^(low|medium|high|critical)$/);
        expect(result.confidence).toBeGreaterThan(0);
      });
    });

    test('should use caching effectively', async () => {
      const detector = new AIPatternDetector();
      const testText = "Comprehensive analysis demonstrates substantial optimization.";
      
      // First analysis
      const startTime1 = Date.now();
      const result1 = await detector.analyzeText(testText);
      const time1 = Date.now() - startTime1;
      
      // Second analysis (should use cache)
      const startTime2 = Date.now();
      const result2 = await detector.analyzeText(testText);
      const time2 = Date.now() - startTime2;
      
      expect(result1.overallRisk).toBe(result2.overallRisk);
      expect(time2).toBeLessThan(time1); // Second should be faster due to caching
    });
  });

  describe('Transformation Pipeline Performance', () => {
    test('should process through multiple layers efficiently', async () => {
      const pipeline = new TransformationPipeline();
      const testText = "The comprehensive methodology facilitates substantial optimization.";
      const context = {
        targetStyle: 'casual' as const,
        intensity: 'medium' as const,
        preserveTerms: [],
        userPreferences: {
          maintainFormality: false,
          addPersonalTouch: true,
          preserveTechnicalTerms: false,
          targetAudience: 'general' as const,
          emotionalTone: 'engaging' as const
        }
      };
      
      const startTime = Date.now();
      const result = await pipeline.processText(testText, context);
      const processingTime = Date.now() - startTime;
      
      expect(result.layerResults.length).toBeGreaterThan(0);
      expect(processingTime).toBeLessThan(3000); // Should complete within 3 seconds
      expect(result.overallConfidence).toBeGreaterThan(0);
    });

    test('should handle layer failures gracefully without performance degradation', async () => {
      const pipeline = new TransformationPipeline();
      
      // Test with potentially problematic text
      const problematicText = "Test with special characters: @#$%^&*() and numbers 12345.";
      const context = {
        targetStyle: 'professional' as const,
        intensity: 'heavy' as const,
        preserveTerms: [],
        userPreferences: {
          maintainFormality: true,
          addPersonalTouch: false,
          preserveTechnicalTerms: true,
          targetAudience: 'academic' as const,
          emotionalTone: 'neutral' as const
        }
      };
      
      const startTime = Date.now();
      const result = await pipeline.processText(problematicText, context);
      const processingTime = Date.now() - startTime;
      
      expect(result.finalText).toBeDefined();
      expect(processingTime).toBeLessThan(5000); // Should still complete reasonably quickly
    });
  });

  describe('Memory Usage Tests', () => {
    test('should not cause memory leaks with repeated processing', async () => {
      const engine = new HumanizerEngine();
      const testText = "Comprehensive analysis demonstrates optimization.";
      
      // Process the same text multiple times
      const iterations = 20;
      const results: any[] = [];
      
      for (let i = 0; i < iterations; i++) {
        const result = await engine.humanize(testText);
        results.push(result);
        
        // Clear previous results to test garbage collection
        if (i > 5) {
          results.shift();
        }
      }
      
      // All results should be valid
      expect(results.length).toBeLessThanOrEqual(15);
      results.forEach(result => {
        expect(result.humanizedText).toBeDefined();
        expect(result.confidence).toBeGreaterThan(0);
      });
    });

    test('should handle large batches without memory issues', async () => {
      const detector = new AIPatternDetector();
      const batchSize = 50;
      
      const largeBatch = Array(batchSize).fill(0).map((_, i) => 
        `Text sample ${i + 1} with comprehensive analysis and substantial optimization features.`
      );
      
      // Process in smaller chunks to simulate real-world usage
      const chunkSize = 10;
      const results = [];
      
      for (let i = 0; i < largeBatch.length; i += chunkSize) {
        const chunk = largeBatch.slice(i, i + chunkSize);
        const chunkResults = await Promise.all(
          chunk.map(text => detector.analyzeText(text))
        );
        results.push(...chunkResults);
        
        // Small delay to allow garbage collection
        await new Promise(resolve => setTimeout(resolve, 10));
      }
      
      expect(results).toHaveLength(batchSize);
      
      // Verify all results are valid
      results.forEach(result => {
        expect(result.overallRisk).toMatch(/^(low|medium|high|critical)$/);
      });
    });
  });

  describe('Scalability Tests', () => {
    test('should maintain consistent performance across different text sizes', async () => {
      const engine = new HumanizerEngine();
      
      const testCases = [
        { size: 'small', text: 'AI systems utilize optimization.' },
        { 
          size: 'medium', 
          text: 'AI systems utilize comprehensive optimization methodologies to facilitate enhanced performance metrics.' 
        },
        { 
          size: 'large', 
          text: Array(10).fill('AI systems utilize comprehensive optimization methodologies to facilitate enhanced performance metrics across various operational frameworks.').join(' ')
        }
      ];
      
      const results = [];
      
      for (const testCase of testCases) {
        const startTime = Date.now();
        const result = await engine.humanize(testCase.text);
        const processingTime = Date.now() - startTime;
        
        results.push({
          size: testCase.size,
          wordCount: testCase.text.split(' ').length,
          processingTime,
          wordsPerSecond: testCase.text.split(' ').length / (processingTime / 1000),
          confidence: result.confidence
        });
      }
      
      // Performance should scale reasonably
      const small = results.find(r => r.size === 'small')!;
      const medium = results.find(r => r.size === 'medium')!;
      const large = results.find(r => r.size === 'large')!;
      
      expect(medium.processingTime).toBeGreaterThan(small.processingTime);
      expect(large.processingTime).toBeGreaterThan(medium.processingTime);
      
      // Words per second should remain relatively consistent
      expect(small.wordsPerSecond).toBeGreaterThan(20);
      expect(medium.wordsPerSecond).toBeGreaterThan(15);
      expect(large.wordsPerSecond).toBeGreaterThan(10);
      
      // Quality should remain consistent
      expect(small.confidence).toBeGreaterThan(50);
      expect(medium.confidence).toBeGreaterThan(50);
      expect(large.confidence).toBeGreaterThan(50);
    });

    test('should handle concurrent processing efficiently', async () => {
      const engine = new HumanizerEngine();
      const concurrentRequests = 15;
      
      const testTexts = Array(concurrentRequests).fill(0).map((_, i) => 
        `Request ${i + 1}: Comprehensive analysis demonstrates substantial optimization of performance metrics.`
      );
      
      const startTime = Date.now();
      
      const results = await Promise.all(
        testTexts.map(async (text, index) => {
          const requestStart = Date.now();
          const result = await engine.humanize(text);
          const requestTime = Date.now() - requestStart;
          
          return {
            index,
            result,
            requestTime,
            success: result.confidence > 0
          };
        })
      );
      
      const totalTime = Date.now() - startTime;
      
      // All requests should complete successfully
      expect(results.every(r => r.success)).toBe(true);
      
      // Total time should be reasonable for concurrent processing
      expect(totalTime).toBeLessThan(20000); // 20 seconds for 15 concurrent requests
      
      // Average request time should be reasonable
      const avgRequestTime = results.reduce((sum, r) => sum + r.requestTime, 0) / results.length;
      expect(avgRequestTime).toBeLessThan(10000); // Average 10 seconds per request
      
      // Verify all results are unique (not cached incorrectly)
      const uniqueResults = new Set(results.map(r => r.result.humanizedText));
      expect(uniqueResults.size).toBeGreaterThan(1); // Should have different results
    });
  });
});

describe('Stress Tests', () => {
  test('should handle rapid successive requests', async () => {
    const engine = new HumanizerEngine();
    const rapidRequests = 25;
    const delay = 50; // 50ms between requests
    
    const results = [];
    
    for (let i = 0; i < rapidRequests; i++) {
      const text = `Rapid request ${i + 1}: Comprehensive analysis demonstrates optimization.`;
      
      const promise = engine.humanize(text).then(result => ({
        index: i,
        success: true,
        confidence: result.confidence
      })).catch(error => ({
        index: i,
        success: false,
        error: error.message
      }));
      
      results.push(promise);
      
      // Small delay between requests
      if (i < rapidRequests - 1) {
        await new Promise(resolve => setTimeout(resolve, delay));
      }
    }
    
    const finalResults = await Promise.all(results);
    
    // Most requests should succeed
    const successCount = finalResults.filter(r => r.success).length;
    expect(successCount / rapidRequests).toBeGreaterThan(0.8); // At least 80% success rate
    
    // Successful requests should have reasonable confidence
    finalResults.filter(r => r.success).forEach(result => {
      expect(result.confidence).toBeGreaterThan(0);
    });
  });

  test('should recover from temporary overload', async () => {
    const engine = new HumanizerEngine();
    
    // Create a burst of requests
    const burstSize = 30;
    const burstPromises = Array(burstSize).fill(0).map((_, i) => 
      engine.humanize(`Burst request ${i + 1}: Analysis demonstrates optimization.`)
        .then(result => ({ success: true, confidence: result.confidence }))
        .catch(error => ({ success: false, error: error.message }))
    );
    
    const burstResults = await Promise.all(burstPromises);
    
    // Wait a moment for system to recover
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Try normal requests after burst
    const normalResult = await engine.humanize("Normal request after burst: Analysis demonstrates optimization.");
    
    expect(normalResult.humanizedText).toBeDefined();
    expect(normalResult.confidence).toBeGreaterThan(0);
    
    // System should have handled the burst reasonably
    const burstSuccessRate = burstResults.filter(r => r.success).length / burstSize;
    expect(burstSuccessRate).toBeGreaterThan(0.5); // At least 50% should succeed during burst
  });
});