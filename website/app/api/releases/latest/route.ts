import { NextResponse } from "next/server";
import { findLatestInstallableRelease, getReleases, pickInstallers, releaseTagToVersion } from "../../../../lib/github";
import { fetchReleaseSnapshot } from "../../../../lib/releases-source";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const releases = await fetchReleaseSnapshot(60);
    const latest = findLatestInstallableRelease(releases) ?? findLatestInstallableRelease(await getReleases(60));
    if (!latest) {
      return NextResponse.json(
        { error: "Release data temporarily unavailable. Please try again later." },
        { status: 503 }
      );
    }
    return NextResponse.json(
      {
        tag: latest.tag_name,
        version: releaseTagToVersion(latest.tag_name),
        publishedAt: latest.published_at,
        notes: latest.body,
        htmlUrl: latest.html_url,
        assets: pickInstallers(latest.assets)
      },
      {
        headers: {
          "Cache-Control": "public, s-maxage=600, stale-while-revalidate=3600"
        }
      }
    );
  } catch (error) {
    return NextResponse.json(
      {
        error: error instanceof Error ? error.message : "Failed to fetch latest release"
      },
      { status: 500 }
    );
  }
}
