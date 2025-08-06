import React, { useState } from 'react'
import { Link } from 'react-router-dom'

const Footer = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const menuItems = [
    { name: 'หน้าหลัก', link: '/' },
    { name: 'สินค้า', link: '/Products' },
    { name: 'เกี่ยวกับ', link: '/Abouts' }
  ]

  return (
    <footer className="bg-gray-700 text-white text-center py-4 mt-auto">
      <div className="container mx-auto">
        <div className="mb-2 space-x-4">
          {menuItems.map((item, index) => (
            <Link
              key={index}
              to={item.link}
              className="text-gray-200 hover:text-white transition"
            >
              {item.name}
            </Link>
          ))}
        </div>
        <p className="text-sm text-gray-300">ศิลปากร แก้วศรี ปวส.1 ทส. เลขที่ 13</p>
      </div>
    </footer>
  )
}

export default Footer