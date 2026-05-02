import { Coffee, Leaf, Heart } from "lucide-react";
import { motion } from "framer-motion";

const features = [
  { icon: Coffee, title: "Single Origin Beans", desc: "Sourced from the finest estates across India and Ethiopia." },
  { icon: Leaf, title: "Freshly Roasted", desc: "Small-batch roasted weekly for peak flavor and aroma." },
  { icon: Heart, title: "Made with Love", desc: "Every cup is crafted by passionate, trained baristas." },
];

const AboutSection = () => {
  return (
    <section id="about" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-14">
          <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground mb-3">
            Why <span className="text-primary italic">Brew & Bean</span>?
          </h2>
          <p className="font-body text-muted-foreground max-w-lg mx-auto">
            We believe great coffee is an experience — not just a drink.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.5 }}
              className="bg-card rounded-xl border border-border p-8 text-center hover:border-primary/30 transition-all group"
            >
              <div className="w-14 h-14 mx-auto mb-5 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                <f.icon className="h-7 w-7 text-primary" />
              </div>
              <h3 className="font-display text-xl font-semibold text-card-foreground mb-2">{f.title}</h3>
              <p className="text-sm text-muted-foreground font-body">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
