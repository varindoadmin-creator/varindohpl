'use client';

import { useLang } from '@/lib/LangContext';

export default function PrivacyPage() {
  const { lang } = useLang();

  return (
    <div>
      <div className="border-b border-edl-line bg-edl-raised">
        <div className="shell py-14 sm:py-20">
          <p className="label text-edl-400 mb-4">
            {lang === 'id' ? 'Legal' : 'Legal'}
          </p>
          <h1 className="display text-edl-ink text-5xl sm:text-7xl">
            {lang === 'id' ? 'Kebijakan Privasi' : 'Privacy Policy'}
          </h1>
          <p className="mt-4 text-[13px] text-edl-400">
            {lang === 'id'
              ? 'Terakhir diperbarui: Juni 2026'
              : 'Last updated: June 2026'}
          </p>
        </div>
      </div>

      <div className="shell py-12 sm:py-16 max-w-3xl">
        <div className="prose-varindo space-y-8 text-[14px] leading-8 text-edl-600">

          {lang === 'id' ? (
            <>
              <section>
                <h2 className="display text-2xl text-edl-ink mb-4">Tentang Kebijakan Ini</h2>
                <p>
                  CV. Varindo Forma Hutama (&quot;Varindo&quot;, &quot;kami&quot;) mengoperasikan situs web varindo.co.id dan aplikasi Android Varindo Catalog. Kebijakan privasi ini menjelaskan bagaimana kami menangani informasi saat Anda menggunakan layanan kami.
                </p>
              </section>

              <section>
                <h2 className="display text-2xl text-edl-ink mb-4">Informasi yang Kami Kumpulkan</h2>
                <p>
                  Situs web ini tidak memiliki formulir permintaan. Kami hanya menerima informasi yang Anda berikan secara sukarela saat menghubungi kami melalui WhatsApp, telepon, atau email, misalnya:
                </p>
                <ul className="mt-3 space-y-2 list-none pl-0">
                  {['Nama atau nama perusahaan', 'Alamat pengiriman', 'Nomor telepon'].map((item) => (
                    <li key={item} className="flex items-center gap-3">
                      <div className="h-px w-4 shrink-0 bg-edl-ink" />
                      {item}
                    </li>
                  ))}
                </ul>
                <p className="mt-4">
                  Informasi ini digunakan semata-mata untuk menindaklanjuti pertanyaan atau pesanan Anda.
                </p>
              </section>

              <section>
                <h2 className="display text-2xl text-edl-ink mb-4">Cara Kami Menggunakan Informasi Anda</h2>
                <p>Informasi yang Anda berikan digunakan untuk:</p>
                <ul className="mt-3 space-y-2 list-none pl-0">
                  {[
                    'Menjawab pertanyaan dan memproses pesanan Anda',
                    'Menghubungi Anda mengenai pertanyaan atau pesanan tersebut',
                    'Mengirimkan produk ke alamat yang Anda berikan'
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <div className="mt-4 h-px w-4 shrink-0 bg-edl-ink" />
                      {item}
                    </li>
                  ))}
                </ul>
              </section>

              <section>
                <h2 className="display text-2xl text-edl-ink mb-4">Penyimpanan Data</h2>
                <p>
                  Informasi yang Anda berikan, termasuk melalui formulir permintaan yang dulu tersedia di situs ini, disimpan secara aman dan hanya dapat diakses oleh tim internal Varindo. Kami tidak menjual, memperdagangkan, atau menyerahkan informasi pribadi Anda kepada pihak ketiga manapun.
                </p>
              </section>

              <section>
                <h2 className="display text-2xl text-edl-ink mb-4">Cookie dan Pelacakan</h2>
                <p>
                  Situs web kami tidak menggunakan cookie pelacakan atau layanan analitik pihak ketiga. Kami tidak melacak perilaku pengguna secara individual.
                </p>
              </section>

              <section>
                <h2 className="display text-2xl text-edl-ink mb-4">Aplikasi Android</h2>
                <p>
                  Aplikasi Android Varindo Catalog adalah Trusted Web Activity (TWA) yang menampilkan situs web varindo.co.id. Aplikasi ini tidak mengumpulkan, menyimpan, atau mengirimkan data apapun secara independen dari situs web.
                </p>
              </section>

              <section>
                <h2 className="display text-2xl text-edl-ink mb-4">Hak Anda</h2>
                <p>
                  Anda berhak meminta penghapusan data pribadi Anda yang telah kami simpan. Untuk melakukan hal ini, hubungi kami melalui email di bawah ini.
                </p>
              </section>

              <section>
                <h2 className="display text-2xl text-edl-ink mb-4">Hubungi Kami</h2>
                <p>Jika Anda memiliki pertanyaan mengenai kebijakan privasi ini, silakan hubungi kami:</p>
                <div className="mt-4 border border-edl-line bg-edl-50 p-5 space-y-2">
                  <p><span className="font-medium text-edl-ink">CV. Varindo Forma Hutama</span></p>
                  <p>Email: <a href="mailto:contact@varindo.co.id" className="text-edl-ink underline underline-offset-2 hover:text-edl-blue transition-colors">contact@varindo.co.id</a></p>
                  <p>WhatsApp: 0812 1001 5224</p>
                  <p>Website: <a href="https://varindo.co.id" className="text-edl-ink underline underline-offset-2 hover:text-edl-blue transition-colors">varindo.co.id</a></p>
                </div>
              </section>
            </>
          ) : (
            <>
              <section>
                <h2 className="display text-2xl text-edl-ink mb-4">About This Policy</h2>
                <p>
                  CV. Varindo Forma Hutama (&quot;Varindo&quot;, &quot;we&quot;, &quot;us&quot;) operates the website varindo.co.id and the Varindo Catalog Android application. This privacy policy explains how we handle information when you use our services.
                </p>
              </section>

              <section>
                <h2 className="display text-2xl text-edl-ink mb-4">Information We Collect</h2>
                <p>
                  This website has no request forms. We only receive information you voluntarily give us when you contact us by WhatsApp, phone, or email, such as:
                </p>
                <ul className="mt-3 space-y-2 list-none pl-0">
                  {['Name or company name', 'Delivery address', 'Phone number'].map((item) => (
                    <li key={item} className="flex items-center gap-3">
                      <div className="h-px w-4 shrink-0 bg-edl-ink" />
                      {item}
                    </li>
                  ))}
                </ul>
                <p className="mt-4">
                  This information is used solely to follow up on your enquiry or order.
                </p>
              </section>

              <section>
                <h2 className="display text-2xl text-edl-ink mb-4">How We Use Your Information</h2>
                <p>Information you provide is used to:</p>
                <ul className="mt-3 space-y-2 list-none pl-0">
                  {[
                    'Answer your enquiries and process your orders',
                    'Contact you about that enquiry or order',
                    'Deliver products to your provided address'
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <div className="mt-4 h-px w-4 shrink-0 bg-edl-ink" />
                      {item}
                    </li>
                  ))}
                </ul>
              </section>

              <section>
                <h2 className="display text-2xl text-edl-ink mb-4">Data Storage</h2>
                <p>
                  Information you give us, including through the request forms this website used to have, is stored securely and accessible only by Varindo&apos;s internal team. We do not sell, trade, or transfer your personal information to any third parties.
                </p>
              </section>

              <section>
                <h2 className="display text-2xl text-edl-ink mb-4">Cookies and Tracking</h2>
                <p>
                  Our website does not use tracking cookies or third-party analytics services. We do not track individual user behaviour.
                </p>
              </section>

              <section>
                <h2 className="display text-2xl text-edl-ink mb-4">Android Application</h2>
                <p>
                  The Varindo Catalog Android app is a Trusted Web Activity (TWA) that displays the varindo.co.id website. The app does not independently collect, store, or transmit any data beyond what the website does.
                </p>
              </section>

              <section>
                <h2 className="display text-2xl text-edl-ink mb-4">Your Rights</h2>
                <p>
                  You may request deletion of any personal data we have stored. To do so, contact us via the email below.
                </p>
              </section>

              <section>
                <h2 className="display text-2xl text-edl-ink mb-4">Contact Us</h2>
                <p>If you have any questions about this privacy policy, please contact us:</p>
                <div className="mt-4 border border-edl-line bg-edl-50 p-5 space-y-2">
                  <p><span className="font-medium text-edl-ink">CV. Varindo Forma Hutama</span></p>
                  <p>Email: <a href="mailto:contact@varindo.co.id" className="text-edl-ink underline underline-offset-2 hover:text-edl-blue transition-colors">contact@varindo.co.id</a></p>
                  <p>WhatsApp: 0812 1001 5224</p>
                  <p>Website: <a href="https://varindo.co.id" className="text-edl-ink underline underline-offset-2 hover:text-edl-blue transition-colors">varindo.co.id</a></p>
                </div>
              </section>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
