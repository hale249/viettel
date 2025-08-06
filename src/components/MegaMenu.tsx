'use client'
import { menu, MenuItem } from '../data/menu'
import Link from 'next/link'
// Đã xoá: import { useState } from 'react'

function renderMenu(items: MenuItem[], level = 0) {
  return (
    <ul className={`pl-${level * 4}`}>
      {items.map((item, idx) => (
        <li key={idx} className="relative group">
          {item.href ? (
            <Link href={item.href} className="block py-2 px-4 hover:bg-blue-50 rounded">
              {item.label}
            </Link>
          ) : (
            <span className="block py-2 px-4 font-semibold">
              {item.label}
            </span>
          )}
          {item.children && item.children.length > 0 && (
            <div className="absolute left-full top-0 min-w-[220px] bg-white shadow-md rounded hidden group-hover:block z-20">
              {renderMenu(item.children, level + 1)}
            </div>
          )}
        </li>
      ))}
    </ul>
  )
}

export default function MegaMenu() {
  return (
    <nav className="relative">
      <div className="flex gap-4">
        {menu.map((item, idx) =>
          <div key={idx} className="relative group">
            {item.href ? (
              <Link href={item.href} className="py-2 px-4 hover:bg-blue-100 rounded">
                {item.label}
              </Link>
            ) : (
              <span className="py-2 px-4 font-semibold cursor-pointer">
                {item.label}
              </span>
            )}
            {item.children && (
              <div className="absolute left-0 top-full min-w-[240px] bg-white shadow-xl rounded-lg hidden group-hover:block z-30">
                {renderMenu(item.children, 1)}
              </div>
            )}
          </div>
        )}
      </div>
    </nav>
  )
}
