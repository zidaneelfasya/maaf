import Link from "next/link";

export default function Home() {
  return (
    <div className="landing-body">
      <div className="greetings">
        <span>H</span>
        <span>E</span>
        <span>L</span>
        <span>L</span>
        <span>O</span>
      </div>
      <div className="greetings">
        <span></span>
        <span></span>
        <span></span>
        <span></span>
        <span></span>
        <span></span>
      </div>
      <div className="description">
        <span>I have a special gift for you!</span>
      </div>
      <div className="button">
        <button>
          <Link href="/flores">Click Me</Link>
        </button>
      </div>
    </div>
  );
}
