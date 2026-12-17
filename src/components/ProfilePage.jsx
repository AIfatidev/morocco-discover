import { useState } from 'react';
import { Icon } from './Icon';
import styles from './ProfilePage.module.css';

const statValues = ['18', '2.4k', '312'];
const tabs = [
  { id: 'posts', icon: 'grid' },
  { id: 'reels', icon: 'camera' },
  { id: 'saved', icon: 'bookmark' },
  { id: 'cities', icon: 'map' },
  { id: 'memories', icon: 'calendar' },
];

const mediaByTab = {
  posts: ['/professional-images/cafe.jpg', '/professional-images/restaurant.jpg', '/professional-images/beach.jpg'],
  reels: ['/professional-images/attraction.jpg', '/professional-images/fastfood.jpg', '/professional-images/mall.jpg'],
  saved: ['/professional-images/cafe-1.jpg', '/professional-images/hotel.jpg', '/professional-images/park.jpg'],
  cities: ['/professional-images/mall-1.jpg', '/professional-images/beach-1.jpg', '/professional-images/attraction-1.jpg'],
  memories: ['/professional-images/parking-1.jpg', '/professional-images/cafe-2.jpg', '/professional-images/restaurant-2.jpg'],
};

export default function ProfilePage({ user, onHome, homeLabel = 'Accueil', labels, sections }) {
  const [activeTab, setActiveTab] = useState('posts');
  const name = user?.username || labels.name;
  const username = user?.username ? user.username.toLowerCase().replace(/\s+/g, '.') : labels.username;
  const activeItems = sections[activeTab] || [];
  const activeTitle = labels.tabs[tabs.findIndex(tab => tab.id === activeTab)] || labels.memoriesTitle;

  return (
    <section id="profile" className={styles.profile}>
      <button className={styles.backHome} type="button" onClick={onHome}>
        <Icon name="home" className={styles.backIcon} />
        {homeLabel}
      </button>
      <div className={styles.cover}>
        <div className={styles.avatar}>
          <Icon name="user" className={styles.avatarIcon} />
        </div>
        <div className={styles.identity}>
          <div>
            <h2>{name}</h2>
            <p>@{username}</p>
          </div>
          <span className={styles.status}>{labels.status}</span>
        </div>
      </div>

      <div className={styles.body}>
        <div className={styles.bioPanel}>
          <p className={styles.bio}>{labels.bio}</p>
          <div className={styles.location}>
            <Icon name="pin" className={styles.smallIcon} />
            {labels.location}
          </div>
          <div className={styles.stats}>
            {labels.stats.map((label, index) => (
              <div key={label}>
                <strong>{statValues[index]}</strong>
                <span>{label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.tabs}>
          {tabs.map((tab, index) => (
            <button
              key={tab.id}
              type="button"
              className={activeTab === tab.id ? styles.activeTab : ''}
              onClick={() => setActiveTab(tab.id)}
            >
              <Icon name={tab.icon} className={styles.tabIcon} />
              {labels.tabs[index]}
            </button>
          ))}
        </div>

        <div className={styles.contentGrid}>
          <div className={styles.memoryPanel}>
            <h3>{activeTitle}</h3>
            <div className={styles.mediaGrid}>
              {activeItems.map((item, index) => (
                <article className={styles.mediaCard} key={`${activeTab}-${item.title}`}>
                  <div className={styles.mediaThumb}>
                    <img src={mediaByTab[activeTab][index % mediaByTab[activeTab].length]} alt={item.title} />
                    {activeTab === 'reels' && (
                      <span className={styles.playBadge}>
                        <Icon name="camera" className={styles.playIcon} />
                      </span>
                    )}
                  </div>
                  <div className={styles.mediaInfo}>
                    <strong>{item.title}</strong>
                    <span>{item.meta}</span>
                    <p>{item.text}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className={styles.settingsPanel}>
            <h3>{labels.privacyTitle}</h3>
            {labels.settings.map(([title, text]) => (
              <label key={title} className={styles.setting}>
                <input type="checkbox" />
                <span>
                  <strong>{title}</strong>
                  <small>{text}</small>
                </span>
              </label>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
