'use client';
import * as React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Bot, Building2, Bus, Inbox, Mail, ShoppingBasket } from 'lucide-react';
import { estateLinks } from '@/data/estate';
import { productGroups, type MenuProduct } from '@/data/productMenu';
import './ProductMenu.css';

const drawn: Record<string, React.ElementType> = { building: Building2, mail: Mail, bus: Bus, basket: ShoppingBasket, bot: Bot, inbox: Inbox };

function Item({ item, onNavigate }: { item: MenuProduct; onNavigate: () => void }) {
  const Icon = drawn[item.icon];
  const outside = item.href.startsWith('http');
  return (
    <li>
      <Link href={item.href} onClick={onNavigate} className="pm-item" target={outside ? '_blank' : undefined} rel={outside ? 'noopener noreferrer' : undefined}>
        <span className="pm-icon">
          {Icon ? <Icon size={20} aria-hidden="true" /> : <Image src={item.icon} alt="" width={30} height={30} />}
        </span>
        <span className="pm-words">
          <span className="pm-name">
            {item.name}
            {item.soon && <em>Soon</em>}
          </span>
          <span className="pm-text">{item.text}</span>
          {outside && <span className="pm-hidden">Opens in a new tab</span>}
        </span>
      </Link>
    </li>
  );
}

/** A catalog: pick a kind on the left, see its products on the right. Phones show every kind in one list. */
export function ProductMenu({ onNavigate }: { onNavigate: () => void }) {
  const [active, setActive] = React.useState(productGroups[0].id);
  const id = React.useId();

  return (
    <div className="pm">
      <div className="pm-body">
        <div className="pm-kinds">
          {productGroups.map((group) => (
            <button
              key={group.id}
              type="button"
              className="pm-kind"
              aria-pressed={active === group.id}
              aria-controls={`${id}-${group.id}`}
              onMouseEnter={() => setActive(group.id)}
              onFocus={() => setActive(group.id)}
              onClick={() => setActive(group.id)}
            >
              <span>
                <strong>{group.title}</strong>
                <small>{group.note}</small>
              </span>
              <i>{group.items.length}</i>
            </button>
          ))}
        </div>
        <div className="pm-panels">
          {productGroups.map((group) => (
            <section key={group.id} id={`${id}-${group.id}`} className="pm-panel" data-active={active === group.id}>
              <h3>{group.title}</h3>
              <ul>
                {group.items.map((item) => (
                  <Item key={item.name} item={item} onNavigate={onNavigate} />
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
      <div className="pm-foot">
        <Link href="/portfolio" onClick={onNavigate} className="pm-all">
          See all our work <ArrowRight size={14} aria-hidden="true" />
        </Link>
        <Link href={estateLinks.demo} onClick={onNavigate} target="_blank" rel="noopener noreferrer">Try the Estate demo</Link>
        <Link href="/services" onClick={onNavigate}>Our services</Link>
      </div>
    </div>
  );
}
