"use client";

import { useEffect, useState, type FormEvent } from "react";
import {
  Bell,
  Bluetooth,
  ChevronRight,
  CircleAlert,
  Clock3,
  Crosshair,
  HeartPulse,
  Home,
  MapPin,
  Menu,
  Moon,
  Navigation,
  Pencil,
  Radio,
  Route,
  Shield,
  ShieldCheck,
  Siren,
  Sun,
  Trash2,
  UserRound,
  Users,
  X,
} from "lucide-react";

type FamilyMember = {
  name: string;
  role: string;
  color: string;
  initials: string;
  left: string;
  top: string;
  status: string;
  phone?: string;
};

type PersonalInfo = {
  name: string;
  phone: string;
  email: string;
  emergencyNote: string;
};

const initialFamily: FamilyMember[] = [
  { name: "Amelia", role: "School", color: "#f2b84b", initials: "AM", left: "28%", top: "35%", status: "Arriving in 12 min" },
  { name: "Jordan", role: "Work", color: "#79a8e8", initials: "JR", left: "66%", top: "24%", status: "At work" },
  { name: "Mum", role: "Home", color: "#e77d63", initials: "MU", left: "72%", top: "68%", status: "At home" },
];

const MIN_CIRCLE_SIZE = 3;
const MAX_CIRCLE_SIZE = 6;

export default function HomePage() {
  const [darkMode, setDarkMode] = useState(false);
  const [sosActive, setSosActive] = useState(false);
  const [walkSafe, setWalkSafe] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [circleOpen, setCircleOpen] = useState(false);
  const [manageCircle, setManageCircle] = useState(false);
  const [familyMembers, setFamilyMembers] = useState(initialFamily);
  const [editingMemberIndex, setEditingMemberIndex] = useState<number | null>(null);
  const [memberName, setMemberName] = useState("");
  const [memberRole, setMemberRole] = useState("");
  const [memberPhone, setMemberPhone] = useState("");
  const [profileOpen, setProfileOpen] = useState(false);
  const [personalInfo, setPersonalInfo] = useState<PersonalInfo>({
    name: "Clevelan Meyers",
    phone: "071 234 5678",
    email: "clevelan.meyers@example.com",
    emergencyNote: "Asthma inhaler in my bag",
  });
  const [profileDraft, setProfileDraft] = useState(personalInfo);
  const [deviceNow, setDeviceNow] = useState<Date | null>(null);
  const [bluetoothDevice, setBluetoothDevice] = useState<{ name?: string; gatt?: { disconnect: () => void } } | null>(null);
  const [bluetoothMessage, setBluetoothMessage] = useState("Connect a nearby device");

  useEffect(() => {
    const updateDeviceTime = () => setDeviceNow(new Date());
    updateDeviceTime();
    const timer = window.setInterval(updateDeviceTime, 30000);
    return () => window.clearInterval(timer);
  }, []);

  const deviceDate = deviceNow
    ? new Intl.DateTimeFormat("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" }).format(deviceNow)
    : "Loading local date";
  const deviceTime = deviceNow
    ? new Intl.DateTimeFormat("en-US", { hour: "numeric", minute: "2-digit" }).format(deviceNow)
    : "--:--";

  function openCircle(manage = false) {
    setManageCircle(manage || familyMembers.length >= MAX_CIRCLE_SIZE);
    setEditingMemberIndex(null);
    setCircleOpen(true);
  }

  function openProfile() {
    setProfileDraft(personalInfo);
    setProfileOpen(true);
  }

  async function connectBluetoothDevice() {
    const bluetooth = (navigator as Navigator & { bluetooth?: { requestDevice: (options: { acceptAllDevices: boolean }) => Promise<{ name?: string; gatt?: { disconnect: () => void } }> } }).bluetooth;
    if (!bluetooth) {
      setBluetoothMessage("Bluetooth unavailable in this browser");
      return;
    }

    try {
      const device = await bluetooth.requestDevice({ acceptAllDevices: true });
      setBluetoothDevice(device);
      setBluetoothMessage("Connected");
    } catch {
      setBluetoothMessage("No device connected");
    }
  }

  function disconnectBluetoothDevice() {
    bluetoothDevice?.gatt?.disconnect();
    setBluetoothDevice(null);
    setBluetoothMessage("Connect a nearby device");
  }

  function saveProfile(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const updatedInfo = {
      ...profileDraft,
      name: profileDraft.name.trim(),
      phone: profileDraft.phone.trim(),
      email: profileDraft.email.trim(),
      emergencyNote: profileDraft.emergencyNote.trim(),
    };
    if (!updatedInfo.name || !updatedInfo.phone || !updatedInfo.email) return;
    setPersonalInfo(updatedInfo);
    setProfileOpen(false);
  }

  function editMember(index: number) {
    const member = familyMembers[index];
    setEditingMemberIndex(index);
    setMemberName(member.name);
    setMemberRole(member.role);
    setMemberPhone(member.phone ?? "");
  }

  function deleteMember(index: number) {
    if (familyMembers.length <= MIN_CIRCLE_SIZE) return;
    const member = familyMembers[index];
    if (!window.confirm(`Remove ${member.name} from your circle?`)) return;
    setFamilyMembers((members) => members.filter((_, memberIndex) => memberIndex !== index));
    if (editingMemberIndex === index) {
      setEditingMemberIndex(null);
      setMemberName("");
      setMemberRole("");
      setMemberPhone("");
    }
  }

  function addMember(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmedName = memberName.trim();
    const trimmedRole = memberRole.trim();
    if (!trimmedName || !trimmedRole) return;
    if (editingMemberIndex === null && familyMembers.length >= MAX_CIRCLE_SIZE) return;

    const initials = trimmedName
      .split(" ")
      .map((part) => part[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();

    if (editingMemberIndex !== null) {
      setFamilyMembers((members) => members.map((member, index) => index === editingMemberIndex ? { ...member, name: trimmedName, role: trimmedRole, phone: memberPhone.trim(), initials } : member));
    } else {
      setFamilyMembers((members) => [...members, { name: trimmedName, role: trimmedRole, phone: memberPhone.trim(), color: "#345f9d", initials, left: "50%", top: "50%", status: "Added to your circle" }]);
    }
    setMemberName("");
    setMemberRole("");
    setMemberPhone("");
    setEditingMemberIndex(null);
    if (!manageCircle) setCircleOpen(false);
  }

  return (
    <main className={darkMode ? "app dark" : "app"}>
      <aside className={menuOpen ? "sidebar sidebar-open" : "sidebar"}>
        <div className="brand"><span className="brand-mark"><ShieldCheck size={20} /></span><span>Hawk Eye</span></div>
        <nav className="nav-list" aria-label="Main navigation">
          <button className="nav-item active"><Home size={18} /> Overview</button>
          <button className="nav-item"><Navigation size={18} /> Live map</button>
          <button className="nav-item" onClick={() => openCircle()}><Users size={18} /> My circle <span className="nav-count">{familyMembers.length}</span></button>
          <button className="nav-item"><MapPin size={18} /> Places</button>
          <button className="nav-item"><Radio size={18} /> Community</button>
        </nav>
        <div className="sidebar-bottom">
          <button className={bluetoothDevice ? "mesh-status mesh-connected" : "mesh-status"} onClick={bluetoothDevice ? disconnectBluetoothDevice : connectBluetoothDevice} aria-label={bluetoothDevice ? `Disconnect ${bluetoothDevice.name || "Bluetooth device"}` : "Connect a Bluetooth device"}><span className="pulse-dot" /><Bluetooth size={16} /><div><strong>Connect Bluetooth Device</strong><small>{bluetoothDevice?.name || bluetoothMessage}</small></div></button>
          <button className="profile" onClick={openProfile}><span className="profile-avatar">{personalInfo.name.split(" ").map((part) => part[0]).join("").slice(0, 2).toUpperCase()}</span><span><strong>{personalInfo.name}</strong><small>Personal account</small></span><ChevronRight size={16} /></button>
        </div>
      </aside>
      {menuOpen && <div className="menu-backdrop" role="presentation" onClick={() => setMenuOpen(false)} />}

      <section className="content">
        <header className="topbar">
          <button className="icon-button mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? <X size={20} /> : <Menu size={20} />}</button>
          <div><p className="eyebrow">{deviceDate}</p><h1>Good morning, {personalInfo.name}</h1></div>
          <div className="top-actions"><button className="icon-button" aria-label="Notifications"><Bell size={19} /><span className="notification-dot" /></button><button className="theme-toggle" onClick={() => setDarkMode(!darkMode)} aria-label="Toggle light and dark mode">{darkMode ? <Sun size={17} /> : <Moon size={17} />}</button></div>
        </header>

        <div className="dashboard-grid">
          <section className="map-panel panel">
            <div className="panel-heading"><div><span className="section-kicker"><Crosshair size={13} /> LIVE LOCATION</span><h2>Everyone is safe</h2></div><button className="outline-button"><Navigation size={15} /> Full map</button></div>
            <div className="map-canvas">
              <div className="map-road road-a" /><div className="map-road road-b" /><div className="map-road road-c" /><div className="map-road road-d" />
              <div className="park park-a">Riverside<br />Park</div><div className="park park-b">Oak<br />Common</div>
              <div className="map-label label-a">Hawthorne Ave</div><div className="map-label label-b">Kingston Road</div>
              {familyMembers.map((person) => <div className="map-person" key={person.name} style={{ left: person.left, top: person.top, borderColor: person.color }}><span style={{ background: person.color }}>{person.initials}</span><small>{person.name}</small></div>)}
              <div className="you-marker"><span><Crosshair size={17} /></span><small>You</small></div>
              <div className="map-controls"><button aria-label="Zoom in">+</button><button aria-label="Zoom out">-</button><button aria-label="Locate me"><Crosshair size={16} /></button></div>
              <div className="risk-key"><span className="low" /> Low risk <span className="medium" /> Moderate <span className="high" /> Higher</div>
            </div>
          </section>

          <section className={sosActive ? "sos-panel panel sos-active" : "sos-panel panel"}>
            <div className="sos-icon"><Siren size={25} /></div><span className="section-kicker">EMERGENCY ASSISTANCE</span><h2>{sosActive ? "SOS is active" : "Need help?"}</h2><p>{sosActive ? "Your response team has your live location." : "Our response team is ready 24/7."}</p><button className="sos-button" onClick={() => setSosActive(!sosActive)}><Siren size={19} /> {sosActive ? "Cancel SOS" : "Hold for SOS"}</button><small className="sos-note"><LockIcon /> Your location is shared only during an active alert</small>
          </section>

          <section className="circle-panel panel"><div className="panel-heading"><div><span className="section-kicker"><Users size={13} /> MY CIRCLE</span><h2>Family activity</h2></div><button className="text-button" onClick={() => openCircle(true)}>View all <ChevronRight size={15} /></button></div><div className="family-list">{familyMembers.map((person) => <div className="family-row" key={person.name}><span className="family-avatar" style={{ background: person.color }}>{person.initials}</span><span className="family-info"><strong>{person.name}</strong><small><span className="online-dot" /> {person.status}</small></span><span className="family-place">{person.role}</span><ChevronRight size={16} /></div>)}</div></section>

          <section className="walk-panel panel"><div className="walk-copy"><span className="section-kicker"><Radio size={13} /> WALK SAFE MODE</span><h2>A little extra peace of mind</h2><p>We&apos;ll listen for unusual sounds and watch your route until you arrive.</p><button className={walkSafe ? "primary-button active" : "primary-button"} onClick={() => setWalkSafe(!walkSafe)}>{walkSafe ? "Walk safe is on" : "Start walk safe"}<ChevronRight size={16} /></button></div><div className="sound-visual"><div className="sound-ring ring-one" /><div className="sound-ring ring-two" /><div className="sound-center"><Radio size={22} /></div></div></section>

          <section className="quick-panel panel"><div className="panel-heading"><div><span className="section-kicker">AT A GLANCE</span><h2>Your safety today</h2></div><Shield size={22} className="muted-icon" /></div><div className="score-row"><strong>84</strong><span>/100<br /><small>Safety score</small></span><div className="score-meter"><span /></div></div><div className="glance-stats"><div><Route size={17} /><span><strong>2</strong><small>Safe routes</small></span></div><div><Clock3 size={17} /><span><strong>{deviceTime}</strong><small>Local time</small></span></div><div><HeartPulse size={17} /><span><strong>Ready</strong><small>Medical info</small></span></div></div></section>

          <section className="escort-panel panel"><div className="escort-icon"><Clock3 size={20} /></div><div><span className="section-kicker">VIRTUAL ESCORT</span><h2>Evening commute</h2><p>Local time <strong>{deviceTime}</strong></p></div><button className="icon-button dark-icon" aria-label="Open escort details"><ChevronRight size={18} /></button></section>
        </div>
        <footer><span><span className="footer-dot" /> All systems operational</span><span>Last updated just now</span></footer>
      </section>

      {circleOpen && <div className="circle-overlay" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setCircleOpen(false); }}>
        <section className={manageCircle ? "circle-dialog circle-dialog-wide" : "circle-dialog"} role="dialog" aria-modal="true" aria-labelledby="circle-dialog-title">
          <div className="circle-dialog-heading"><div><span className="section-kicker"><Users size={13} /> MY CIRCLE</span><h2 id="circle-dialog-title">{manageCircle ? "Manage your circle" : "Add someone you trust"}</h2></div><button className="icon-button" onClick={() => setCircleOpen(false)} aria-label="Close add person form"><X size={18} /></button></div>
          {manageCircle && <><p className="circle-limit">{familyMembers.length} of {MAX_CIRCLE_SIZE} circle members</p><div className="circle-members">{familyMembers.map((member, index) => <div className="circle-member" key={`${member.name}-${index}`}><span className="family-avatar" style={{ background: member.color }}>{member.initials}</span><span className="circle-member-info"><strong>{member.name}</strong><small>{member.role}{member.phone ? ` · ${member.phone}` : ""}</small></span><button className="member-action" onClick={() => editMember(index)} aria-label={`Edit ${member.name}`}><Pencil size={15} /></button><button className="member-action delete-action" disabled={familyMembers.length <= MIN_CIRCLE_SIZE} onClick={() => deleteMember(index)} aria-label={familyMembers.length <= MIN_CIRCLE_SIZE ? "At least three circle members are required" : `Delete ${member.name}`}><Trash2 size={15} /></button></div>)}</div></>}
          {(!manageCircle || editingMemberIndex !== null) && <><p className="circle-dialog-copy">Keep your safety circle close by adding a trusted contact.</p>
            <form className="member-form" onSubmit={addMember}>
              <label>Name<input required value={memberName} onChange={(event) => setMemberName(event.target.value)} placeholder="e.g. Taylor Morgan" /></label>
              <label>Relationship<input required value={memberRole} onChange={(event) => setMemberRole(event.target.value)} placeholder="e.g. Partner, friend, or parent" /></label>
              <label>Phone number <span>(optional)</span><input type="tel" value={memberPhone} onChange={(event) => setMemberPhone(event.target.value)} placeholder="e.g. 071 234 5678" /></label>
              <div className="member-form-actions"><button type="button" className="cancel-button" onClick={() => manageCircle ? setEditingMemberIndex(null) : setCircleOpen(false)}>Cancel</button><button type="submit" className="primary-button">{editingMemberIndex === null ? "Add to circle" : "Save changes"}</button></div>
            </form>
          </>}
        </section>
      </div>}
      {profileOpen && <div className="circle-overlay" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setProfileOpen(false); }}>
        <section className="circle-dialog profile-dialog" role="dialog" aria-modal="true" aria-labelledby="profile-dialog-title">
          <div className="circle-dialog-heading"><div><span className="section-kicker"><UserRound size={13} /> USER PROFILE</span><h2 id="profile-dialog-title">Personal information</h2></div><button className="icon-button" onClick={() => setProfileOpen(false)} aria-label="Close personal information form"><X size={18} /></button></div>
          <p className="circle-dialog-copy">Keep your details current so your safety circle can reach you.</p>
          <form className="member-form" onSubmit={saveProfile}>
            <label>Full name<input required value={profileDraft.name} onChange={(event) => setProfileDraft({ ...profileDraft, name: event.target.value })} /></label>
            <label>Phone number<input required type="tel" value={profileDraft.phone} onChange={(event) => setProfileDraft({ ...profileDraft, phone: event.target.value })} /></label>
            <label>Email address<input required type="email" value={profileDraft.email} onChange={(event) => setProfileDraft({ ...profileDraft, email: event.target.value })} /></label>
            <label>Emergency information <span>(optional)</span><textarea value={profileDraft.emergencyNote} onChange={(event) => setProfileDraft({ ...profileDraft, emergencyNote: event.target.value })} placeholder="Anything responders should know" /></label>
            <div className="member-form-actions"><button type="button" className="cancel-button" onClick={() => setProfileOpen(false)}>Cancel</button><button type="submit" className="primary-button">Save profile</button></div>
          </form>
        </section>
      </div>}
      <button className="floating-profile" onClick={openProfile} aria-label="Open user profile"><UserRound size={20} /></button>
    </main>
  );
}

function LockIcon() { return <span className="lock-icon">&#9679;</span>; }
