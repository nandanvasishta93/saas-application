import {
  FiEdit,
  FiCopy,
  FiLayers,
  FiZap,
  FiPower,
  FiTool,
  FiScissors,
  FiDroplet,
  FiGrid,
  FiSlash,
  FiSun,
  FiSettings,
  FiMonitor,
  FiSmartphone,
  FiPenTool,
  FiPieChart,
  FiCrosshair,
  FiImage,
  FiMessageCircle,
  FiUser,
  FiLink
} from 'react-icons/fi'

import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaLinkedinIn,
  FaYoutube,
  FaDiscord,
  FaTelegramPlane,
  FaRedditAlien,
  FaSlack,
  FaSkype,
  FaTwitch,
  FaBehance,
  FaSpotify,
  FaPinterestP,
  FaGithub
} from 'react-icons/fa'

const iconBox =
  'w-20 h-20 rounded-2xl bg-neutral-800 flex items-center justify-center text-white text-2xl hover:bg-neutral-700 transition'

export default function IconsGrid() {
  return (
    <section className="px-16 py-32 space-y-24">

      {/* ICONS */}
      <div>
        <h2 className="text-4xl font-bold mb-12">Icons</h2>

        <div className="grid grid-cols-4 md:grid-cols-8 gap-8">
          {[
            FiEdit, FiCopy, FiGrid, FiLayers, FiZap, FiPower, FiTool, FiDroplet,
            FiLayers, FiSlash, FiGrid, FiSun, FiCrosshair, FiSettings, FiMonitor, FiCopy,
            FiCrosshair, FiZap, FiPieChart, FiScissors, FiImage, FiUser, FiMessageCircle, FiLink,
            FiMonitor, FiSmartphone, FiPenTool, FiDroplet, FiSettings, FiImage, FiPieChart, FiScissors
          ].map((Icon, i) => (
            <div key={i} className={iconBox}>
              <Icon />
            </div>
          ))}
        </div>
      </div>

      {/* SOCIAL */}
      <div>
        <h2 className="text-4xl font-bold mb-12">Social</h2>

        <div className="grid grid-cols-4 md:grid-cols-8 gap-8">
          {[
            FaFacebookF,
            FaInstagram,
            FaTwitter,
            FaLinkedinIn,
            FaYoutube,
            FaDiscord,
            FaTelegramPlane,
            FaRedditAlien,
            FaSlack,
            FaSkype,
            FaTwitch,
            FaBehance,
            FaSpotify,
            FaPinterestP,
            FaGithub
          ].map((Icon, i) => (
            <div key={i} className={iconBox}>
              <Icon />
            </div>
          ))}
        </div>
      </div>

    </section>
  )
}
