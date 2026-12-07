import { analyzeRepository, type CodeAnalysisResult } from "@codemap/parser";

import {
  scanRepository,
  type RepositoryScanResult,
} from "./repository-scanner.service.js";

export type CompleteRepositoryAnalysis = {
  scan: RepositoryScanResult;
  codeAnalysis: CodeAnalysisResult;
};

export async function analyzeExtractedRepository(
  rootDir: string,
): Promise<CompleteRepositoryAnalysis> {
  
  const scan = await scanRepository(rootDir);
  const codeAnalysis = await analyzeRepository(rootDir, scan.tree);

  return {
    scan,
    codeAnalysis,
  };
}
