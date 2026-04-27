import { Resource } from './resource.js';

function normalize(s: string): string {
  return s.trim().toLowerCase();
}

export function processOne(input: string): string {
  const r = Resource.acquire();
  try {
    // pretend to do work with `r`
    return `${normalize(input)}#${r.id}`;
  } finally {
    r.release();
  }
}

export function processTwo(a: string, b: string): string[] {
  const ra = Resource.acquire();
  try {
    const ra_result = `${normalize(a)}#${ra.id}`;
    const rb = Resource.acquire();
    try {
      return [ra_result, `${normalize(b)}#${rb.id}`];
    } finally {
      rb.release();
    }
  } finally {
    ra.release();
  }
}
