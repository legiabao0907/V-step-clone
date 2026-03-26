import { Profile } from '../feature/profile/components/Profile';

const ProfilePage = () => {
  return (
    <div style={{
      padding: '24px 32px',
      maxWidth: 1100,
      margin: '0 auto',
      minHeight: '100vh',
      background: '#f8fafc',
    }}>
      <Profile />
    </div>
  );
};

export default ProfilePage;
