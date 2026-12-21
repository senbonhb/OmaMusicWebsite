const VERSION = "1.1.0";
const REPO = "https://github.com/senbonhb/OmaMusic";
const RELEASE = `${REPO}/releases/download/v${VERSION}`;

const DOWNLOADS = [
  { name: "Ubuntu and Debian", note: "Ubuntu 24.04+, Debian 13+", file: `OmaMusic_${VERSION}_amd64.deb`, run: "sudo apt install ./OmaMusic_*_amd64.deb" },
  { name: "Fedora", note: ".rpm package", file: `OmaMusic-${VERSION}-1.x86_64.rpm`, run: "sudo dnf install ./OmaMusic-*.x86_64.rpm" },
  { name: "Any other Linux", note: "AppImage; needs PipeWire and ALSA", file: `OmaMusic_${VERSION}_amd64.AppImage`, run: "chmod +x OmaMusic_*.AppImage && ./OmaMusic_*.AppImage" },
];

const PROMISES = [
  ["Free", "No price, no premium tier, no trial."],
  ["Open source", "MIT licensed. Read it, change it, ship it."],
  ["No login", "Install it and press play."],
  ["No ads, no tracking", "It sends nothing home about you."],
];

const FEATURES = [
  {
    shot: "nowplaying",
    alt: "Now Playing with cover art and synced lyrics",
    title: "Lyrics that keep up",
    text: "The line being sung stays in the middle; click any line to jump to it. Words come from your own .lrc files and tags, or from LRCLIB, and the online lookup can be switched off.",
  },
  {
    shot: "songs",
    alt: "The song list filtered to FLAC files",
    title: "Your files, untouched",
    text: "FLAC, MP3, MP4 and M4A, with a bit-perfect switch and, once PipeWire is set to allow it, output at each file’s own sample rate. Albums and artists sort themselves out, duplicates are listed once, and one toggle shows only FLAC or only video.",
  },
  {
    shot: "folders",
    alt: "Importing a playlist on the Folders page",
    title: "Bring your playlists",
    text: "Paste a YouTube or Spotify link and get local files with a matching playlist. Audio comes from YouTube as AAC, so it is not lossless. Import only music you have the right to copy.",
  },
];

/** `true` and `false` become a tick and a dash. */
const COMPARISON: [string, ...(string | boolean)[]][] = [
  ["Price", "Free", "Free with ads, or paid", "Subscription", "Free"],
  ["No account needed", true, false, false, true],
  ["No ads", true, "Paid plans", true, true],
  ["Open source", true, false, false, true],
  ["Lossless", "Your files", "Paid plans", "Yes", "Your files"],
  ["Linux app", true, true, false, true],
  ["Synced lyrics", true, true, true, "No .lrc panel"],
  ["Huge streaming catalogue", false, true, true, false],
  ["Phone apps", "Not yet", true, true, true],
  ["Windows and macOS", "Not yet", true, true, true],
];
const PLAYERS = ["OmaMusic", "Spotify", "Apple Music", "VLC"];

function Cell({ value }: { value: string | boolean }) {
  if (value === true) return <span className="yes" role="img" aria-label="Yes">✓</span>;
  if (value === false) return <span className="no" role="img" aria-label="No">–</span>;
  return <>{value}</>;
}

/** The app window, framed. */
function Shot({ name, alt, eager }: { name: string; alt: string; eager?: boolean }) {
  return (
    <a className="shot" href={`/shots/${name}.webp`}>
      <img src={`/shots/${name}.webp`} alt={alt} width={1920} height={1200} loading={eager ? "eager" : "lazy"} />
    </a>
  );
}

export default function Page() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <header className="bar">
        <a className="brand" href="#main">
          <img src="/logo.svg" alt="" width={32} height={32} />
          OmaMusic
        </a>
        <nav aria-label="Page">
          <a href="#features">Features</a>
          <a href="#compare">Compare</a>
          <a href="#download">Download</a>
          <a href={REPO}>GitHub</a>
        </nav>
      </header>

      <main id="main">
        <section className="hero">
          <img className="logo" src="/logo.svg" alt="" width={112} height={112} />
          <p className="eyebrow">Local · Lossless · Yours</p>
          <h1>Your music, untouched.</h1>
          <p className="lead">A music player for Linux that plays the files you own, exactly as they are. Made for Omarchy, at home on Ubuntu, Fedora and Debian too.</p>
          <div className="actions">
            <a className="button solid" href="#download">Download {VERSION}</a>
            <a className="button" href={REPO}>View source</a>
          </div>
          <Shot name="albums" alt="The OmaMusic window showing a grid of albums" eager />
        </section>

        <ul className="promises">
          {PROMISES.map(([title, text]) => (
            <li key={title}>
              <strong>{title}</strong>
              <span>{text}</span>
            </li>
          ))}
        </ul>

        <section id="features">
          <h2>All in one window</h2>
          <p className="sub">Player, library, lyrics, importer and FLAC sharing. Plus a tray menu, media keys, a command line and an Omarchy bar dropdown.</p>
          {FEATURES.map((f) => (
            <article className="feature" key={f.shot}>
              <div>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </div>
              <Shot name={f.shot} alt={f.alt} />
            </article>
          ))}
        </section>

        <section id="soulseek">
          <article className="feature">
            <div>
              <h3>Share FLAC, peer to peer</h3>
              <p>Search, download and share lossless files over Soulseek from the Discover page. It is off until you switch it on, and only one dedicated folder is ever shared.</p>
              <p className="note">Others can see your IP address, as on any peer-to-peer network. Results do not say what is free to copy: check a release&rsquo;s licence before you download or share it.</p>
            </div>
            <Shot name="discover" alt="The Discover page with search results shown as a grid" />
          </article>
        </section>

        <section id="compare">
          <h2>How it compares</h2>
          <p className="sub">Streaming services win on catalogue and phones. OmaMusic is for the music you keep.</p>
          <div className="scroll" tabIndex={0} role="region" aria-label="Comparison table">
            <table>
              <thead>
                <tr>
                  <td />
                  {PLAYERS.map((p) => <th key={p} scope="col">{p}</th>)}
                </tr>
              </thead>
              <tbody>
                {COMPARISON.map(([label, ...values]) => (
                  <tr key={label}>
                    <th scope="row">{label}</th>
                    {values.map((v, i) => <td key={PLAYERS[i]}><Cell value={v} /></td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="fine">Checked December 2026. Plans and features change, so check each provider. Names belong to their owners, who are not connected with OmaMusic.</p>
        </section>

        <section id="rust">
          <h2>Built in Rust</h2>
          <p className="sub">The audio engine, the library and the background service are Rust. The window is a small Tauri app with a TypeScript interface.</p>
          <ol className="layers">
            <li><strong>Window, tray, command line</strong><span>Close the window and the music keeps playing.</span></li>
            <li><strong>Background service</strong><span>Decoding, queue, library and search, talking over a private local socket.</span></li>
            <li><strong>PipeWire</strong><span>Carries the audio out, at the file&rsquo;s own sample rate when allowed to.</span></li>
          </ol>
        </section>

        <section id="download">
          <h2>Download</h2>
          <p className="sub">Version {VERSION}, 64-bit Intel and AMD.</p>
          <div className="cards">
            {DOWNLOADS.map((d) => (
              <article key={d.file}>
                <h3>{d.name}</h3>
                <p>{d.note}</p>
                <a className="button solid" href={`${RELEASE}/${d.file}`}>Download {d.file.slice(d.file.lastIndexOf("."))}</a>
                <code>{d.run}</code>
              </article>
            ))}
          </div>
          <div className="source">
            <h3>Arch and Omarchy</h3>
            <code>{`git clone ${REPO}.git\ncd OmaMusic/packaging/arch && makepkg -si`}</code>
          </div>
          <p className="fine">
            The Ubuntu, Fedora and AppImage packages are new; please <a href={`${REPO}/issues`}>report problems</a>. On GNOME the tray icon needs the AppIndicator extension. <a href={`${REPO}/releases`}>All releases</a>
          </p>
          <ul className="platforms">
            <li className="now"><strong>Linux</strong><span>Available now</span></li>
            <li><strong>Windows</strong><span>Coming in a future update</span></li>
            <li><strong>Android</strong><span>Coming in a future update</span></li>
          </ul>
        </section>
      </main>

      <footer>
        <p>Built by <a href="https://www.senbonhb.com">senbon</a></p>
        <p>
          <a href={REPO}>GitHub</a>
          <a href={`${REPO}/blob/main/LICENSE`}>MIT licence</a>
          <a href={`${REPO}/releases`}>Releases</a>
        </p>
      </footer>
    </>
  );
}
