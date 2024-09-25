import FaceSeekWidget from "../components/FaceSeekWidget";

const REF = process.env.NEXT_PUBLIC_FACESEEK_REF || "YOURCODE";

export default function Page() {
  return (
    <main style={{ maxWidth: 720, margin: "2rem auto", padding: "0 1rem" }}>
      <h1>Check images before you share them</h1>
      <p>A page for checking political images that may be fake or recycled.</p>
      <FaceSeekWidget kind="ai" refCode={REF} />
      <p><small>Check with official sources for election information.</small></p>
    </main>
  );
}
