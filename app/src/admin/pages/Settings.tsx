import { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Save } from 'lucide-react';
import AdminPageHeader from '@/admin/components/AdminPageHeader';
import LocalizedField from '@/admin/components/LocalizedField';
import Button from '@/components/ui/Button';
import FormField from '@/components/ui/FormField';
import Input from '@/components/ui/Input';
import { useToast } from '@/admin/components/Toast';
import { getSettings, upsertSetting } from '@/admin/api/settings';
import { asLocalized, emptyLocalized, errorMessage, type LocalizedValue } from '@/admin/lib/helpers';

type ContactSettings = {
  whatsapp: string;
  whatsappDisplay: string;
  email: string;
  phone: string;
};
type SocialSettings = {
  facebook: string;
  instagram: string;
  googleBusiness: string;
};
type HomeSettings = {
  heroOverline: LocalizedValue;
  heroTitle: LocalizedValue;
  heroSubtitle: LocalizedValue;
};

const str = (o: unknown, key: string): string => {
  if (o && typeof o === 'object' && !Array.isArray(o)) {
    const v = (o as Record<string, unknown>)[key];
    return typeof v === 'string' ? v : '';
  }
  return '';
};
const loc = (o: unknown, key: string): LocalizedValue =>
  asLocalized(o && typeof o === 'object' && !Array.isArray(o) ? (o as Record<string, unknown>)[key] : undefined);

export default function Settings() {
  const toast = useToast();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const [contact, setContact] = useState<ContactSettings>({
    whatsapp: '',
    whatsappDisplay: '',
    email: '',
    phone: '',
  });
  const [social, setSocial] = useState<SocialSettings>({
    facebook: '',
    instagram: '',
    googleBusiness: '',
  });
  const [home, setHome] = useState<HomeSettings>({
    heroOverline: emptyLocalized(),
    heroTitle: emptyLocalized(),
    heroSubtitle: emptyLocalized(),
  });

  useEffect(() => {
    let active = true;
    getSettings()
      .then((map) => {
        if (!active) return;
        const c = map.contact;
        const s = map.social;
        const h = map.home;
        setContact({
          whatsapp: str(c, 'whatsapp'),
          whatsappDisplay: str(c, 'whatsappDisplay'),
          email: str(c, 'email'),
          phone: str(c, 'phone'),
        });
        setSocial({
          facebook: str(s, 'facebook'),
          instagram: str(s, 'instagram'),
          googleBusiness: str(s, 'googleBusiness'),
        });
        setHome({
          heroOverline: loc(h, 'heroOverline'),
          heroTitle: loc(h, 'heroTitle'),
          heroSubtitle: loc(h, 'heroSubtitle'),
        });
        setError(null);
      })
      .catch((e) => active && setError(errorMessage(e)))
      .finally(() => active && setLoading(false));
    return () => {
      active = false;
    };
  }, []);

  const save = async () => {
    setSaving(true);
    try {
      await upsertSetting('contact', { ...contact });
      await upsertSetting('social', { ...social });
      await upsertSetting('home', {
        heroOverline: { ...home.heroOverline },
        heroTitle: { ...home.heroTitle },
        heroSubtitle: { ...home.heroSubtitle },
      });
      toast('Paramètres enregistrés.');
    } catch (e) {
      toast(errorMessage(e), 'error');
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      <Helmet>
        <title>Paramètres — Admin Mada Jack's Safari</title>
      </Helmet>
      <AdminPageHeader title="Paramètres" description="Coordonnées, réseaux et textes de la Home." />

      {loading ? (
        <p className="py-10 text-center text-body-sm text-ink-400">Chargement…</p>
      ) : error ? (
        <p className="rounded-lg bg-error/10 px-4 py-3 text-body-sm text-error">{error}</p>
      ) : (
        <div className="flex flex-col gap-10">
          {/* Contact */}
          <section>
            <h2 className="mb-4 font-serif text-h3 text-ink-900">Contact</h2>
            <div className="grid gap-5 sm:grid-cols-2">
              <FormField label="WhatsApp (num. wa.me)" htmlFor="s-wa" hint="Sans + ni espaces, ex. 261...">
                <Input id="s-wa" value={contact.whatsapp} onChange={(e) => setContact({ ...contact, whatsapp: e.target.value })} />
              </FormField>
              <FormField label="WhatsApp (affiché)" htmlFor="s-wad">
                <Input id="s-wad" value={contact.whatsappDisplay} onChange={(e) => setContact({ ...contact, whatsappDisplay: e.target.value })} />
              </FormField>
              <FormField label="Email" htmlFor="s-email">
                <Input id="s-email" type="email" value={contact.email} onChange={(e) => setContact({ ...contact, email: e.target.value })} />
              </FormField>
              <FormField label="Téléphone" htmlFor="s-phone">
                <Input id="s-phone" value={contact.phone} onChange={(e) => setContact({ ...contact, phone: e.target.value })} />
              </FormField>
            </div>
          </section>

          {/* Réseaux sociaux */}
          <section>
            <h2 className="mb-4 font-serif text-h3 text-ink-900">Réseaux sociaux</h2>
            <div className="grid gap-5 sm:grid-cols-2">
              <FormField label="Facebook" htmlFor="s-fb">
                <Input id="s-fb" value={social.facebook} onChange={(e) => setSocial({ ...social, facebook: e.target.value })} />
              </FormField>
              <FormField label="Instagram" htmlFor="s-ig">
                <Input id="s-ig" value={social.instagram} onChange={(e) => setSocial({ ...social, instagram: e.target.value })} />
              </FormField>
              <FormField label="Google Business" htmlFor="s-gb">
                <Input id="s-gb" value={social.googleBusiness} onChange={(e) => setSocial({ ...social, googleBusiness: e.target.value })} />
              </FormField>
            </div>
          </section>

          {/* Textes de la Home */}
          <section>
            <h2 className="mb-4 font-serif text-h3 text-ink-900">Textes de la Home (Hero)</h2>
            <div className="flex flex-col gap-5">
              <LocalizedField label="Sur-titre" value={home.heroOverline} onChange={(heroOverline) => setHome({ ...home, heroOverline })} />
              <LocalizedField label="Titre" value={home.heroTitle} onChange={(heroTitle) => setHome({ ...home, heroTitle })} />
              <LocalizedField label="Sous-titre" multiline value={home.heroSubtitle} onChange={(heroSubtitle) => setHome({ ...home, heroSubtitle })} />
            </div>
          </section>

          <div>
            <Button variant="primary" onClick={save} loading={saving} iconLeft={<Save size={16} aria-hidden="true" />}>
              Enregistrer
            </Button>
          </div>
        </div>
      )}
    </>
  );
}
