import axios from 'axios';

interface VisionLabel {
  description?: string;
  score?: number;
}

interface VisionResponse {
  responses?: Array<{
    labelAnnotations?: VisionLabel[];
    fullTextAnnotation?: { text?: string };
  }>;
}

export async function analyzeImageBase64(
  base64Content: string,
  mimeType: string
): Promise<string[]> {
  const key = process.env.GOOGLE_VISION_API_KEY;
  if (!key) return [];
  const url = `https://vision.googleapis.com/v1/images:annotate?key=${encodeURIComponent(key)}`;
  const body = {
    requests: [
      {
        image: { content: base64Content },
        features: [
          { type: 'LABEL_DETECTION', maxResults: 12 },
          { type: 'TEXT_DETECTION', maxResults: 1 },
        ],
      },
    ],
  };
  try {
    const { data } = await axios.post<VisionResponse>(url, body, {
      timeout: 20000,
    });
    const labels =
      data.responses?.[0]?.labelAnnotations?.map((l) =>
        (l.description ?? '').toLowerCase()
      ) ?? [];
    const text = data.responses?.[0]?.fullTextAnnotation?.text ?? '';
    const textTokens = text
      .split(/\s+/)
      .map((t) => t.toLowerCase().replace(/[^a-z0-9]/gi, ''))
      .filter((t) => t.length > 2)
      .slice(0, 15);
    return Array.from(new Set([...labels, ...textTokens]));
  } catch {
    return [];
  }
}
