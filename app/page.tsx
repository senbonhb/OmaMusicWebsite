import Command from "./CopyButton";
import LyricsDemo from "./LyricsDemo";
import Opening from "./Opening";
import ScanRace from "./ScanRace";
import Shot from "./Shot";
import Tour, { type Stop } from "./Tour";

const VERSION = "3.0.0";
const REPO = "https://github.com/senbonhb/OmaMusic";
const RELEASE = `${REPO}/releases/download/v${VERSION}`;

const DOWNLOADS = [
  { name: "Ubuntu and Debian", note: "Ubuntu 24.04+, Debian 13+", file: "omamusic-linux-x86_64.deb", label: ".deb", run: "sudo apt install ./omamusic-linux-x86_64.deb" },
  { name: "Fedora", note: "RPM package", file: "omamusic-linux-x86_64.rpm", label: ".rpm", run: "sudo dnf install ./omamusic-linux-x86_64.rpm" },
  { name: "Arch and Omarchy", note: "Save it in an empty folder, then run this there", file: "PKGBUILD", label: "PKGBUILD", run: "sudo pacman -Syu\nmakepkg -si" },
  { name: "Any other Linux", note: "Needs PipeWire, ALSA, D-Bus and Vulkan libraries", file: "omamusic-linux-x86_64.AppImage", label: "AppImage", run: "chmod +x omamusic-linux-x86_64.AppImage\n./omamusic-linux-x86_64.AppImage" },
];

const PROMISES = [
  ["Free", "No price, no premium tier, no trial."],
  ["Open source", "GPL-3.0. Read it, change it, share it."],
  ["No login", "Install it and press play."],
  ["No ads, no tracking", "It sends nothing home about you."],
];

const NEW = [
  ["Repeat and shuffle", "Repeat the queue or one song. Turn shuffle off and the order comes back."],
  ["Play next", "Put a song straight after this one, and move things around in the queue."],
  ["Picks up where you left off", "The queue and position return after a restart, paused."],
  ["More formats", "WAV, AIFF, Ogg Vorbis and Opus join FLAC, MP3, MP4 and M4A."],
  ["Choose where it plays", "Pick an output device. With bit-perfect on, a missing one is never swapped for another."],
  ["Drives that come and go", "An unplugged music drive no longer empties your library or playlists."],
];

const TOUR: Stop[] = [
  { shot: "library", name: "Library", alt: "The Library page listing songs with cover art, one of them playing", text: "Every song in one list. Filter to video or FLAC, or press / to search." },
  { shot: "albums", name: "Albums", alt: "The Albums page as a grid of covers", text: "Albums and artists sort themselves out, and songs saved twice are listed once, as the best copy." },
  { shot: "now", name: "Now Playing", alt: "Now Playing over the blurred artwork, with the format and what comes next", text: "The artwork, the file’s format and sample rate, and what comes next." },
  { shot: "playlists", name: "Playlists", alt: "The Playlists page with three playlists", text: "Make your own, or get them from a YouTube or Spotify link." },
  { shot: "queue", name: "Queue", alt: "The Queue page with buttons to reorder and remove songs", text: "See what is coming, move it up or down, or take it out." },
];

const PATH = [
  ["Your file", "FLAC, MP3, MP4, M4A, WAV, AIFF, Ogg Vorbis or Opus, left exactly as it is."],
  ["Audio service", "Decoding, queue, library and search, in Rust. Close the window and it keeps playing."],
  ["PipeWire", "Switches to the file’s own sample rate, once you allow it to."],
  ["Your speakers", "The device you chose, with a bit-perfect switch that leaves the samples alone."],
];

/** `true` and `false` become a tick and a dash. */
type Row = [string, ...(string | boolean)[]];
const PLAYERS = [
  { name: "OmaMusic", version: VERSION, url: REPO },
  { name: "Strawberry", version: "1.2.31", url: "https://www.strawberrymusicplayer.org" },
  { name: "DeaDBeeF", version: "1.10.4", url: "https://deadbeef.sourceforge.io" },
  { name: "Tauon", version: "15.1.1", url: "https://tauonmusicbox.rocks" },
  { name: "Rhythmbox", version: "3.5.1", url: "https://gnome.pages.gitlab.gnome.org/rhythmbox/" },
];
const COMPARISON: { title: string; rows: Row[] }[] = [
  {
    title: "Playing your files",
    rows: [
      ["Free and open source", true, true, true, true, true],
      ["Bit-perfect option", true, "On Linux", false, true, false],
      ["Lyrics that follow the song", true, "Not released yet", "Plain text", true, "Plain text"],
    ],
  },
  {
    title: "Getting music",
    rows: [
      ["FLAC search and sharing over Soulseek", true, false, false, false, false],
      ["YouTube or Spotify link to local files", true, false, false, false, false],
    ],
  },
  {
    title: "Where others do more",
    rows: [
      ["Equaliser", false, true, true, true, "Plugin"],
      ["ReplayGain", false, true, true, true, "Plugin"],
      ["Tag editor", false, true, true, true, true],
      ["Internet radio", false, true, true, true, true],
      ["Music servers such as Subsonic or Jellyfin", false, true, false, true, false],
      ["Windows and macOS", false, "Sponsor builds", true, true, false],
    ],
  },
];

function Cell({ value }: { value: string | boolean }) {
  if (value === true) return <span className="yes" role="img" aria-label="Yes">✓</span>;
  if (value === false) return <span className="no" role="img" aria-label="No">–</span>;
  return <>{value}</>;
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
          <a href="#new">New in 3.0</a>
          <a href="#features">Tour</a>
          <a href="#compare">Compare</a>
          <a href="#download">Download</a>
          <a href={REPO}>GitHub</a>
        </nav>
      </header>

      <main id="main">
        <section className="hero">
          <h1>Your music, <br />untouched.</h1>
          <div className="intro">
            <p className="lead">A music player for Linux that plays the files you own, exactly as they are. Made for Omarchy, at home on Ubuntu, Fedora and Debian too.</p>
            <div className="actions">
              <a className="button solid" href="#download">Download {VERSION}</a>
              <a className="button" href={REPO}>View source</a>
            </div>
          </div>
          <Opening>
            <Shot name="albums" alt="The OmaMusic window showing a grid of albums" eager />
          </Opening>
        </section>

        <ul className="promises">
          {PROMISES.map(([title, text]) => (
            <li key={title}>
              <strong>{title}</strong>
              <span>{text}</span>
            </li>
          ))}
        </ul>

        <section id="new">
          <h2>New in 3.0</h2>
          <p className="sub">The window has been rebuilt in Rust with gpui-kit. Your library, playlists and settings carry over.</p>
          <ScanRace />
          <ul className="changes">
            {NEW.map(([title, text]) => (
              <li key={title}>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ul>
          <p className="fine"><a href={`${REPO}/releases/tag/v${VERSION}`}>Full release notes</a></p>
        </section>

        <section id="features">
          <h2>All in one window</h2>
          <p className="sub">Library, playlists, queue and lyrics, plus a tray menu, media keys and an Omarchy bar dropdown.</p>
          <Tour stops={TOUR} />
        </section>

        <section id="lyrics" className="split">
          <div>
            <h2>Lyrics that keep up</h2>
            <p className="sub">The line being sung stays in the middle. Words come from your own .lrc files and tags, or from LRCLIB, and the online lookup can be switched off.</p>
            <p className="fine">A demonstration with made-up words, faster than a real song.</p>
          </div>
          <LyricsDemo />
        </section>

        <section id="rust">
          <h2>From your file to your speakers</h2>
          <p className="sub">The window, the audio service and the library are all Rust.</p>
          <ol className="path">
            {PATH.map(([title, text]) => (
              <li key={title}>
                <strong>{title}</strong>
                <span>{text}</span>
              </li>
            ))}
          </ol>
        </section>

        <section id="soulseek">
          <h2>Bring more music in</h2>
          <p className="sub">Both are optional, and nothing uses the network for them until you ask.</p>
          <div className="pair">
            <article>
              <h3>Import a playlist</h3>
              <p>Paste a YouTube or Spotify link and get local files with a matching playlist.</p>
              <p className="note">Audio comes from YouTube as AAC, so it is not lossless. Downloading is against YouTube&rsquo;s terms: import only music you have the right to copy.</p>
            </article>
            <article>
              <h3>Share FLAC, peer to peer</h3>
              <p>Search, download and share lossless files over Soulseek from the Discover page. It is off until you switch it on, and only one dedicated folder is ever shared.</p>
              <p className="note">Others can see your IP address, as on any peer-to-peer network. Results do not say what is free to copy: check a release&rsquo;s licence before you download or share it.</p>
            </article>
          </div>
        </section>

        <section id="compare">
          <h2>How it compares</h2>
          <p className="sub">Against other players for the music you keep. If you need an equaliser, tag editing or Windows today, Strawberry or Tauon will suit you better.</p>
          <div className="scroll" tabIndex={0} role="region" aria-label="Comparison table">
            <table>
              <thead>
                <tr>
                  <td />
                  {PLAYERS.map((p) => (
                    <th key={p.name} scope="col">
                      <a href={p.url}>{p.name}</a>
                      <small>{p.version}</small>
                    </th>
                  ))}
                </tr>
              </thead>
              {COMPARISON.map((group) => (
                <tbody key={group.title}>
                  <tr className="group">
                    <th scope="rowgroup">{group.title}</th>
                    <td colSpan={PLAYERS.length} />
                  </tr>
                  {group.rows.map(([label, ...values]) => (
                    <tr key={label}>
                      <th scope="row">{label}</th>
                      {values.map((v, i) => <td key={PLAYERS[i].name}><Cell value={v} /></td>)}
                    </tr>
                  ))}
                </tbody>
              ))}
            </table>
          </div>
          <p className="fine">Checked 24 December 2026 against each project&rsquo;s own pages and source. A dash means we found no sign of it there. Spotted a mistake? <a href="https://github.com/senbonhb/OmaMusicWebsite/issues">Tell us</a>. Names belong to their owners, who are not connected with OmaMusic.</p>
        </section>

        <section id="download">
          <h2>Download {VERSION}</h2>
          <p className="sub">For 64-bit Intel and AMD Linux with a Vulkan-capable graphics driver.</p>
          <div className="cards">
            {DOWNLOADS.map((d) => (
              <article key={d.file}>
                <h3>{d.name}</h3>
                <p>{d.note}</p>
                <a className="button solid" href={`${RELEASE}/${d.file}`}>Download {d.label}</a>
                <Command text={d.run} />
              </article>
            ))}
          </div>
          <p className="fine">
            Coming from 2.x? Quit OmaMusic first. On GNOME the tray icon needs the AppIndicator extension.{" "}
            <a href={`${RELEASE}/SHA256SUMS`}>Checksums</a> · <a href={`${REPO}/blob/main/docs/install.md`}>Install guide</a> · <a href={`${REPO}/releases`}>All releases</a>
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
          <a href={`${REPO}/blob/main/LICENSE`}>GPL-3.0 licence</a>
          <a href={`${REPO}/releases`}>Releases</a>
        </p>
      </footer>
    </>
  );
}
