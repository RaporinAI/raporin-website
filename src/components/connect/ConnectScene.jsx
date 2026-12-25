import { useId } from "react";
import { useT } from "../../lib/i18n";
import s from "./connect.module.css";

// Raporin Connect akışı: eczacının bulunduğu yer → eczanedeki bilgisayar → Medula.
// Üç yuvarlak ağ noktası, aralarında bağlantı hattı; telefonda alt alta, adı yanında. Resimlerde ayrıntı az tutulur.
const SKIN = "#F2C3A0";
const HAIR = "#4B362C";
const INK = "#10232D";

/** Eczacının bulunduğu yer değişince oturduğu yer, kıyafeti ve manzara değişir. */
const OUTFIT = { ev: "#F0B45F", kafe: "#E58E73", yazlik: "#FFFFFF" };

function Person({ place }) {
  const top = OUTFIT[place];
  const legs = place === "yazlik" ? "#7FA8C9" : "#3F5B6B";
  return (
    <g>
      {place !== "kafe" && (
        <g>
          <rect x="311" y="392" width="33" height="96" rx="15" fill={legs} />
          <rect x="356" y="392" width="33" height="96" rx="15" fill={legs} />
          <ellipse cx="324" cy="490" rx="24" ry="11" fill={place === "ev" ? "#E58E73" : "#C98B5B"} />
          <ellipse cx="376" cy="490" rx="24" ry="11" fill={place === "ev" ? "#E58E73" : "#C98B5B"} />
        </g>
      )}
      <rect x="337" y="222" width="26" height="34" rx="11" fill="#E3AE89" />
      <path d="M290 392V292c0-28 22-44 44-46 8 9 24 9 32 0 22 2 44 18 44 46v100z" fill={top} />
      {place === "yazlik" && <path d="M350 254v130M302 282h96M298 306h104M296 330h108M296 354h108" stroke="#8CC7DE" strokeWidth="5" opacity=".55" />}
      <path d="M334 246c8 11 24 11 32 0" fill="none" stroke="#00000022" strokeWidth="4" strokeLinecap="round" />
      {/* Yüz */}
      <circle cx="317" cy="200" r="7" fill={SKIN} /><circle cx="383" cy="200" r="7" fill={SKIN} />
      <path d="M318 190c0-24 14-36 32-36s32 12 32 36v10c0 22-14 38-32 38s-32-16-32-38z" fill={SKIN} />
      <path d="M314 196c-6-34 10-58 38-58 30 0 42 24 34 58-4-6-5-14-7-20-16 2-36-1-46-10-5 8-13 14-14 22z" fill={HAIR} />
      <path d="M333 201q4-5 8 0M359 201q4-5 8 0" fill="none" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
      <path d="M339 215q11 11 22 0" fill="none" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
      <circle cx="329" cy="212" r="5" fill="#EE9C85" opacity=".5" /><circle cx="371" cy="212" r="5" fill="#EE9C85" opacity=".5" />
      {/* Kollar */}
      <path d="M302 292c-14 26-20 48-12 70l18 8M398 292c14 26 20 48 12 70l-18 8" fill="none" stroke={top} strokeWidth="25" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M302 292c-14 26-20 48-12 70l18 8M398 292c14 26 20 48 12 70l-18 8" fill="none" stroke="#0000000B" strokeWidth="25" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
}

function Laptop({ id }) {
  return (
    <g>
      <ellipse cx="350" cy="330" rx="110" ry="70" fill={`url(#${id}glow)`} />
      <rect x="284" y="298" width="132" height="86" rx="9" fill="#20343C" />
      <rect x="287" y="301" width="126" height="80" rx="7" fill={`url(#${id}lid)`} />
      <image href="/demo/amblem.webp" x="333" y="323" width="34" height="34" />
      <rect x="272" y="382" width="156" height="9" rx="4.5" fill="#B9CBD0" />
      <circle cx="286" cy="376" r="9" fill={SKIN} /><circle cx="414" cy="376" r="9" fill={SKIN} />
    </g>
  );
}

const Steam = ({ x, y }) => (
  <path d={`M${x} ${y}q-6-9 0-17t0-17M${x + 13} ${y + 2}q-6-9 0-17t0-17`} fill="none" stroke="#C9B7A2" strokeWidth="3" strokeLinecap="round" opacity=".7" />
);

const Armchair = ({ main, light, dark }) => (
  <g>
    <ellipse cx="350" cy="494" rx="180" ry="17" fill="#00000012" />
    <rect x="224" y="456" width="16" height="30" rx="6" fill="#8A6142" /><rect x="460" y="456" width="16" height="30" rx="6" fill="#8A6142" />
    <rect x="234" y="212" width="232" height="240" rx="52" fill={main} />
    <rect x="250" y="228" width="200" height="180" rx="42" fill={light} opacity=".35" />
    <rect x="246" y="396" width="208" height="68" rx="20" fill={light} />
    <rect x="202" y="322" width="62" height="146" rx="29" fill={dark} /><rect x="436" y="322" width="62" height="146" rx="29" fill={dark} />
  </g>
);

const SideTable = ({ children }) => (
  <g>
    <path d="M534 404l-12 84M554 404l12 84" stroke="#A97B55" strokeWidth="7" strokeLinecap="round" />
    <rect x="504" y="394" width="80" height="12" rx="6" fill="#C4946B" />
    {children}
  </g>
);

/** İnce belli çay bardağı. */
const Tea = () => (
  <g>
    <ellipse cx="544" cy="392" rx="23" ry="5" fill="#fff" stroke="#E3D3C0" strokeWidth="1.5" />
    <path d="M532 350h24c1 12-6 14-5 22 1 7 5 10 3 18h-20c-2-8 2-11 3-18 1-8-6-10-5-22z" fill="#fff" opacity=".9" stroke="#D9CBBB" strokeWidth="1.5" />
    <path d="M533 357h22c-1 8-5 10-4 16 1 6 4 9 2 15h-18c-2-6 1-9 2-15 1-6-3-8-4-16z" fill="#C6502C" />
    <Steam x={538} y={342} />
  </g>
);

function Home({ id }) {
  return (
    <g>
      <rect width="640" height="560" fill={`url(#${id}homeWall)`} />
      <rect y="458" width="640" height="102" fill="#EBD5BA" /><rect y="454" width="640" height="7" fill="#fff" opacity=".7" />
      {/* Pencerede akşam */}
      <rect x="130" y="56" width="168" height="186" rx="14" fill="#fff" />
      <svg x="139" y="65" width="150" height="168" viewBox="0 0 150 168">
        <rect width="150" height="168" fill={`url(#${id}night)`} />
        <circle cx="105" cy="42" r="19" fill="#FFE9B8" /><circle cx="97" cy="37" r="16" fill="#2B4C69" />
        <g fill="#fff"><circle cx="26" cy="30" r="2" /><circle cx="58" cy="54" r="1.6" /><circle cx="38" cy="78" r="1.6" /><circle cx="128" cy="84" r="2" /></g>
        <path d="M0 168v-46h24v-20h26v34h20v-52h30v40h22v-22h28v66z" fill="#17344B" />
        <g fill="#FFD27A"><rect x="31" y="112" width="6" height="8" /><rect x="78" y="94" width="6" height="8" /><rect x="88" y="110" width="6" height="8" /><rect x="128" y="124" width="6" height="8" /></g>
      </svg>
      <path d="M214 60v178M134 150h160" stroke="#fff" strokeWidth="6" />
      <rect x="118" y="238" width="192" height="13" rx="6" fill="#fff" />
      <Armchair main="#1C9A8C" light="#4DBFAE" dark="#138073" />
      <SideTable><Tea /></SideTable>
    </g>
  );
}

function Cafe({ id }) {
  return (
    <g>
      <rect width="640" height="560" fill={`url(#${id}cafeWall)`} />
      <rect y="470" width="640" height="90" fill="#DCC3A6" /><rect y="466" width="640" height="7" fill="#fff" opacity=".7" />
      <rect x="50" y="74" width="236" height="250" rx="14" fill="#6E4F3A" />
      <svg x="60" y="84" width="216" height="230" viewBox="0 0 216 230">
        <rect width="216" height="230" fill="#CDEEF3" /><circle cx="170" cy="48" r="20" fill="#FFE39B" />
        <path d="M0 230v-94h54v-34h58v60h44v-40h60v108z" fill="#A9D3D4" />
        <g fill="#5DBB94"><circle cx="40" cy="164" r="32" /><circle cx="68" cy="178" r="26" /></g><rect x="46" y="184" width="8" height="46" fill="#8A6142" />
        <rect y="212" width="216" height="18" fill="#E7DFD1" />
      </svg>
      <path d="M168 78v242" stroke="#6E4F3A" strokeWidth="7" />
      <path d="M42 74h252v26c0 12-21 12-21 0 0 12-21 12-21 0 0 12-21 12-21 0 0 12-21 12-21 0 0 12-21 12-21 0 0 12-21 12-21 0 0 12-21 12-21 0 0 12-21 12-21 0 0 12-21 12-21 0 0 12-21 12-21 0 0 12-21 12-21 0 0 12-21 12-21 0z" fill="#17A894" />
      {[[420, 86]].map(([x, h]) => (
        <g key={x}>
          <circle cx={x} cy={h + 34} r="74" fill={`url(#${id}lamp)`} />
          <path d={`M${x} 0v${h}`} stroke="#6E4F3A" strokeWidth="3" /><path d={`M${x - 28} ${h + 26}c0-36 56-36 56 0z`} fill="#20343C" /><circle cx={x} cy={h + 29} r="8" fill="#FFE1A0" />
        </g>
      ))}
      <rect x="276" y="230" width="148" height="190" rx="30" fill="none" stroke="#A97B55" strokeWidth="13" />
    </g>
  );
}

const CafeTable = () => (
  <g>
    <ellipse cx="350" cy="516" rx="92" ry="13" fill="#6E4F3A" /><rect x="341" y="400" width="18" height="112" fill="#6E4F3A" />
    <rect x="164" y="389" width="372" height="20" rx="10" fill="#C4946B" /><rect x="164" y="389" width="372" height="7" rx="3.5" fill="#DDB48D" />
    <ellipse cx="478" cy="388" rx="32" ry="6" fill="#fff" stroke="#E3D3C0" strokeWidth="1.5" />
    <path d="M457 354h42c0 22-8 32-21 32s-21-10-21-32z" fill="#fff" stroke="#E3D3C0" strokeWidth="1.5" /><path d="M499 360c15-2 14 18-3 17" fill="none" stroke="#fff" strokeWidth="6" />
    <ellipse cx="478" cy="355" rx="19" ry="4" fill="#7A4B32" />
    <Steam x={472} y={346} />
  </g>
);

function Summer({ id }) {
  return (
    <g>
      <rect width="640" height="560" fill={`url(#${id}sky)`} />
      <circle cx="528" cy="96" r="66" fill="#FFE9AE" opacity=".5" /><circle cx="528" cy="96" r="38" fill="#FFD36E" />
      <path d="M0 268c70-46 130-40 190-10 40-18 70-14 110 10z" fill="#8FCDB9" />
      <rect y="266" width="640" height="154" fill={`url(#${id}sea)`} />
      <path d="M40 304h60M130 338h46M520 316h70M480 360h50M30 376h70" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity=".6" />
      <path d="M0 410q160-20 320 0t320 0v150H0z" fill="#F6E1BC" /><path d="M0 410q160-20 320 0t320 0" fill="none" stroke="#fff" strokeWidth="8" opacity=".85" />
      {/* Şemsiye */}
      <path d="M190 96v378" stroke="#fff" strokeWidth="9" strokeLinecap="round" />
      <path d="M36 142C50 66 116 34 190 34s140 32 154 108z" fill="#17A894" /><path d="M94 142c4-60 44-100 96-108 52 8 92 48 96 108z" fill="#fff" /><path d="M150 142c4-60 18-96 40-108 22 12 36 48 40 108z" fill="#17A894" />
      <Armchair main="#E9C79C" light="#FFF6E8" dark="#D9AE7C" />
      <SideTable>
        <path d="M526 344h36l-5 48h-26z" fill="#FFF3C4" stroke="#fff" strokeWidth="3" /><path d="M528 356h32l-4 34h-24z" fill="#FFD75E" />
        <circle cx="562" cy="345" r="11" fill="#FFE27A" stroke="#F2BE3C" strokeWidth="3" /><path d="M543 380l8-56" stroke="#E58E73" strokeWidth="4" strokeLinecap="round" />
      </SideTable>
    </g>
  );
}

/** Akşam eczane karanlıktır ama içerideki bilgisayar açık durur. */
function Pharmacy({ id, closed }) {
  const t = useT();
  return (
    <g>
      <rect width="480" height="480" fill="#E9FBF6" /><rect y="362" width="480" height="118" fill="#D3F1E9" />
      <g transform="translate(57.6 53) scale(.76)">
      <rect x="72" y="84" width="336" height="332" rx="18" fill="#fff" />
      <path d="M60 96a22 22 0 0 1 22-22h316a22 22 0 0 1 22 22v62H60z" fill={`url(#${id}brand)`} />
      <text x="240" y="129" textAnchor="middle" fontSize="38" fontWeight="800" letterSpacing="7" fill="#fff">{t("ECZANE")}</text>
      <rect x="98" y="184" width="284" height="206" rx="14" fill={closed ? "#174A55" : "#DDF5EF"} />
      <circle cx="240" cy="272" r="118" fill={`url(#${id}glow)`} />
      <rect x="164" y="212" width="152" height="104" rx="11" fill="#20343C" /><rect x="172" y="220" width="136" height="88" rx="6" fill="#F0FFFB" />
      <image href="/demo/amblem.webp" x="214" y="238" width="52" height="52" />
      <rect x="230" y="316" width="20" height="22" fill="#8FA7AE" /><rect x="202" y="336" width="76" height="8" rx="4" fill="#8FA7AE" />
      <rect x="116" y="344" width="248" height="13" rx="5" fill="#C4946B" />
      </g>
    </g>
  );
}

function Medula() {
  return (
    <g>
      <rect width="480" height="480" fill="#F1F8FB" />
      <g transform="translate(43.2 43.2) scale(.82)">
      <rect x="66" y="92" width="348" height="296" rx="22" fill="#fff" stroke="#CFE3EA" strokeWidth="3" />
      <path d="M66 142v-28a22 22 0 0 1 22-22h304a22 22 0 0 1 22 22v28z" fill="#DCEBF1" />
      <g fill="#9DB9C5"><circle cx="94" cy="117" r="7" /><circle cx="116" cy="117" r="7" /><circle cx="138" cy="117" r="7" /></g>
      <circle cx="240" cy="265" r="70" fill="#17A894" />
      <path d="M207 267l23 23 44-47" fill="none" stroke="#fff" strokeWidth="15" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </g>
  );
}

function Stop({ title, viewBox, children }) {
  return (
    <li className={s.stop}>
      <svg viewBox={viewBox} className={s.picture} aria-hidden="true">{children}</svg>
      <p className="text-lg font-bold text-gray-900 lg:text-xl">{title}</p>
    </li>
  );
}

/** İki nokta arasındaki bağlantı hattı. */
const Link = ({ run, wait }) => (
  <li aria-hidden="true" className={s.link}>
    <svg key={run} viewBox="0 0 120 120" className={s.net} data-run={run ? "play" : "wait"} style={{ "--wait": wait }}>
      <path d="M8 60h104" pathLength="1" fill="none" stroke="#17C6A3" strokeOpacity=".2" strokeWidth="13" className={s.halo} />
      <path d="M8 60h104" pathLength="1" fill="none" stroke="#12A08F" strokeWidth="4.5" className={s.line} />
      <circle cx="8" cy="60" r="7" fill="#fff" stroke="#12A08F" strokeWidth="4.5" />
      <circle cx="112" cy="60" r="7" fill="#fff" stroke="#12A08F" strokeWidth="4.5" />
      <g className={s.hub}><circle cx="60" cy="60" r="15" fill="#17C6A3" opacity=".22" /><circle cx="60" cy="60" r="8.5" fill="#0F918B" /></g>
      <circle cx="8" cy="60" r="6" fill="#fff" stroke="#5FF0D5" strokeWidth="4" className={s.pulse} />
    </svg>
  </li>
);

const YOU = { ev: "Eviniz", kafe: "Kafe", yazlik: "Yazlığınız" };

export default function ConnectScene({ place, run }) {
  const t = useT();
  const id = useId().replace(/\W/g, "");
  return (
    <div className={s.wrap}>
      <ol className={s.flow}>
        <Stop viewBox="110 40 480 480" title={t(YOU[place])}>
          <defs>
            <linearGradient id={`${id}brand`}><stop stopColor="#17C6A3" /><stop offset="1" stopColor="#0F918B" /></linearGradient>
            <linearGradient id={`${id}lid`} x2="1" y2="1"><stop stopColor="#F4FFFC" /><stop offset="1" stopColor="#C9F2E8" /></linearGradient>
            <linearGradient id={`${id}homeWall`} x2="0" y2="1"><stop stopColor="#FFF8EC" /><stop offset="1" stopColor="#FDEBD2" /></linearGradient>
            <linearGradient id={`${id}cafeWall`} x2="0" y2="1"><stop stopColor="#F8F4EC" /><stop offset="1" stopColor="#EFE4D3" /></linearGradient>
            <linearGradient id={`${id}night`} x2="0" y2="1"><stop stopColor="#23415E" /><stop offset="1" stopColor="#4F7C97" /></linearGradient>
            <linearGradient id={`${id}sky`} x2="0" y2="1"><stop stopColor="#BDE9F6" /><stop offset=".5" stopColor="#EFFBFB" /></linearGradient>
            <linearGradient id={`${id}sea`} x2="0" y2="1"><stop stopColor="#4FBFCB" /><stop offset="1" stopColor="#8FE0DC" /></linearGradient>
            <radialGradient id={`${id}lamp`}><stop stopColor="#FFD98F" stopOpacity=".7" /><stop offset="1" stopColor="#FFD98F" stopOpacity="0" /></radialGradient>
            <radialGradient id={`${id}glow`}><stop stopColor="#5FF0D5" stopOpacity=".5" /><stop offset="1" stopColor="#5FF0D5" stopOpacity="0" /></radialGradient>
          </defs>
          <g key={place} className={s.scene}>
            {place === "ev" ? <Home id={id} /> : place === "kafe" ? <Cafe id={id} /> : <Summer id={id} />}
            <Person place={place} />
            <Laptop id={id} />
            {place === "kafe" && <CafeTable />}
          </g>
        </Stop>
        <Link run={run} wait=".3s" />
        <Stop viewBox="0 0 480 480" title={t("Eczaneniz")}>
          <Pharmacy id={id} closed={place === "ev"} />
        </Stop>
        <Link run={run} wait="1s" />
        <Stop viewBox="0 0 480 480" title="Medula">
          <Medula />
        </Stop>
      </ol>
    </div>
  );
}
