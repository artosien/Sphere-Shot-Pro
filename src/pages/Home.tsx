import { useNavigate } from 'react-router-dom';
import BottomNav from '../components/BottomNav';

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="bg-background-light dark:bg-background-dark text-slate-900 dark:text-white min-h-screen pb-32">
      <header className="sticky top-0 z-50 flex items-center justify-between p-4 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md">
        <div className="flex items-center gap-3">
          <div className="bg-primary p-2 rounded-lg flex items-center justify-center">
            <span className="material-symbols-outlined text-white text-2xl">360</span>
          </div>
          <h1 className="text-xl font-bold tracking-tight">Sphere Shot Pro</h1>
        </div>
        <div className="size-10 rounded-full border-2 border-primary/20 overflow-hidden">
          <img
            alt="User Profile"
            className="w-full h-full object-cover"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDdx49bEJdGp1MIQjOA-7ujwC7Jn1aooTzMXyYM8rFNMlVoNRvppGUEUchU83P4Rd853gMcADpfrLPB6is4-Orwil4LZdAq6N25PIrVg2RfisZYjdtmT11UxJ1qKVcRVEu-11CzaO_PnGbhhYROZtv7XunTULGznHp5casHMCVHSzTYC0FnleEMXGoguNuTs4fINH8a2o_pPCkt_rNNTGo2MN6Nea-diUhoQUAZsXRjDKFbdueV2iwhQrhtwrxom8Q8Bv16QYA4NoRe"
          />
        </div>
      </header>

      <main className="max-w-md mx-auto">
        <div className="p-4">
          <div
            onClick={() => navigate('/capture')}
            className="relative group cursor-pointer overflow-hidden rounded-xl bg-gradient-to-br from-primary/90 to-[#064a8e] shadow-xl shadow-primary/10 transition-transform active:scale-98"
          >
            <div
              className="absolute inset-0 opacity-40 mix-blend-overlay bg-center bg-cover"
              style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBXPl0llHuXD4YS87o7EocYHyFV9oIXO478uapCuBDnMwqIQmlBBPX_FURqrgZgnY9CDDLjaC0OPTgK6LW0-XfJNdHAGOpv3sSguhW0nRe7VdsLg9bMT3MHwHgy7Vr8lf0XnU_vKGcA2BwKijem8tM58NFk3WgqS-2MDSuVZPi3nmLN7Ex2BOrDJF4d7m3W2jbTwVPRgcrJGo2h3fn-1bvhm-SCoRSKpxLQjhIEL3-DFCuWwLsQZwgfu6TnKnhF4LYWWXt0aLJMrQ0A')" }}
            >
            </div>
            <div className="relative p-6 flex flex-col items-start gap-4">
              <div className="size-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                <span className="material-symbols-outlined text-white text-3xl font-bold">add</span>
              </div>
              <div>
                <h2 className="text-2xl font-bold text-white leading-tight">Start New Project</h2>
                <p className="text-white/80 text-sm mt-1">Stitch a new 360° masterpiece</p>
              </div>
              <button className="bg-white text-primary px-6 py-2.5 rounded-full text-sm font-bold shadow-lg transition-transform active:scale-95">
                Capture Now
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 px-4 py-2">
          <div
            onClick={() => navigate('/capture')}
            className="flex flex-col items-center justify-center gap-3 p-5 bg-white dark:bg-[#182634] rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 transition-all active:bg-slate-50 dark:active:bg-slate-800 cursor-pointer"
          >
            <div className="size-12 rounded-full bg-primary/10 flex items-center justify-center">
              <span className="material-symbols-outlined text-primary text-2xl">photo_camera</span>
            </div>
            <p className="font-semibold text-sm">Open Camera</p>
          </div>
          <div className="flex flex-col items-center justify-center gap-3 p-5 bg-white dark:bg-[#182634] rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 transition-all active:bg-slate-50 dark:active:bg-slate-800 cursor-pointer">
            <div className="size-12 rounded-full bg-primary/10 flex items-center justify-center">
              <span className="material-symbols-outlined text-primary text-2xl">gallery_thumbnail</span>
            </div>
            <p className="font-semibold text-sm">Upload Gallery</p>
          </div>
        </div>

        <div className="flex items-center justify-between px-4 pt-8 pb-3">
          <h2 className="text-xl font-bold dark:text-white">Your 360s</h2>
          <button className="text-primary text-sm font-semibold">See All</button>
        </div>

        <div className="grid grid-cols-2 gap-3 px-4">
          <ProjectCard
            title="Modern Loft"
            date="2 hours ago"
            image="https://lh3.googleusercontent.com/aida-public/AB6AXuDkbJ24MmT2WRQ2U24B7BofMiaYFg0Xhf6f48qT-edFddtPodxFe2g28UUyzoLoFdfYw62hOKiPorHHRU1xmIcjgfEQzJMdoEMsvVzVb6aT0mJW1xF2uRjg4TODlf4sFo7poEM9Ad9BOKQhcgWquzAHS2Xo8_Pl80IgGeTw5xn2N073URNFgzjD-PchU3jx6d1VxexuMQtn-MnlIhG57APsOIQQvgs3HAxpfcSsjrlmxq1oslrw2uOkQYseSZcktptmA5R7mFsFCPwt"
            id="1"
          />
          <ProjectCard
            title="Sunset Beach"
            date="Yesterday"
            image="https://lh3.googleusercontent.com/aida-public/AB6AXuC0XOdUhx9XVzR3Lei9O_wJg3MJyMRGovPYm55S4u9U6U0te05LDeMNdm3NJmB1w1E8TqE0ZOr643EV_yQ-e_AjWE9oraNr9Sr_NNj2pcKTTLDG03cC0o4VF0gR2O6hyNevzmx1Q1-tsqZZiykrkFihj9BhDCw9qPBgM4n6aiXS9WZ4X7iZtvSzl_S7FFIddM7xid8aUub_PnDHZeoxGRhlsXqiNrDb49AP1Waw2RnDlTTJ86RVNQ9tvsjWJA7z8sBfU_gddsc6npCs"
            id="2"
          />
          <ProjectCard
            title="Forest Trail"
            date="3 days ago"
            image="https://lh3.googleusercontent.com/aida-public/AB6AXuC806LYvIpmr7DPTSR3D4-5Vfw185iKrAhKltX8y19u5iSV-Dftx3_6AhpxnOlgmQrfNTFKVdjDXby48HsG4j_49aRvXXbyig-KUUOS0JrczVvH5uYhK-DnjmVKCF5BcBltuthJTWG5ZMIUYv-yaN0AkpC3bRpREDpJ1dhRNnDXHFX1oey0kZkg_lO03varNR3TbibbnbB1J_q-gyedW1_mLnx6yujv4rrIlgDGoPnNDVvyfd_hSiBjpVT7n78kXn0ZoyTSnIKOQ5Ys"
            id="3"
          />
          <ProjectCard
            title="Downtown Night"
            date="Oct 12, 2023"
            image="https://lh3.googleusercontent.com/aida-public/AB6AXuBi56d_E9suBRLhpumta3u8Hnfzgw8YhZ79dE6OO3kWByiElA_qf8r3Ts0UpHt30MBDEb1d_PFEs7JFNamFzbhf5aAY80EDv55OrDxrfQiGqpOV5gdqfrLFUOw5Ea1gX2S8R4IpLuRSW6MfEEYCSD_02U4WN0WZG4MMRDXdVhtYO4-XGyBkOc1EbiyDe0hL0uCzZTdfJHvWZEe8_mNoIPYCLY6L0fcDWri-ZjPv_8u7BlL3J955iH9fL65LHs4ESmPJ-BnXulwYUaPg"
            id="4"
          />
        </div>

        <div className="h-10"></div>
      </main>

      <BottomNav />
    </div>
  );
}

function ProjectCard({ title, date, image, id }: { title: string, date: string, image: string, id: string }) {
  const navigate = useNavigate();
  return (
    <div
      onClick={() => navigate(`/viewer/${id}`)}
      className="group relative flex flex-col gap-2 cursor-pointer"
    >
      <div
        className="w-full aspect-[4/3] bg-center bg-no-repeat bg-cover rounded-xl shadow-md overflow-hidden relative transition-transform active:scale-95"
        style={{ backgroundImage: `url('${image}')` }}
      >
        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors"></div>
        <div className="absolute top-2 right-2 bg-black/40 backdrop-blur-md px-2 py-0.5 rounded-md flex items-center gap-1">
          <span className="material-symbols-outlined text-white text-xs">360</span>
        </div>
      </div>
      <div className="px-1">
        <p className="text-sm font-semibold truncate text-slate-900 dark:text-slate-100">{title}</p>
        <p className="text-[10px] text-slate-500 dark:text-slate-400">{date}</p>
      </div>
    </div>
  );
}
