export function Footer() {
  return (
    <footer className="border-t border-border bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-lg">🐕</span>
              </div>
              <span className="font-bold text-xl">PawPals Daycare</span>
            </div>
            <p className="text-muted-foreground">
              Premium dog daycare coming to Brampton, Ontario. Where every dog is treated like family.
            </p>
          </div>

          <div className="space-y-4">
            <h4 className="font-semibold">Services</h4>
            <ul className="space-y-2 text-muted-foreground">
              <li>Full Day Daycare</li>
              <li>Half Day Programs</li>
              <li>Overnight Boarding</li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="font-semibold">Contact</h4>
            <ul className="space-y-2 text-muted-foreground">
              <li>📍 Brampton, Ontario</li>
              <li>📞 (Coming Soon)</li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="font-semibold">Follow Us</h4>
            <div className="flex gap-4">
              <a href="https://www.facebook.com/profile.php?id=61563376894251" className="text-muted-foreground hover:text-foreground transition-colors">
                Facebook
              </a>
              <a href="https://www.instagram.com/pawpals_brampton/?hl=en" className="text-muted-foreground hover:text-foreground transition-colors">
                Instagram
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-8 text-center text-muted-foreground">
          <p>&copy; 2025 PawPals Daycare. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
