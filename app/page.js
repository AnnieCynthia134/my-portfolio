export default function Portfolio() {
  return (
    <div className="min-h-screen bg-black text-white font-sans">
      <section className="px-8 py-20 max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <div>
            <p className="text-sm tracking-[0.3em] text-gray-400 uppercase mb-4">
              DevOps • Cloud • AWS
            </p>
            <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6">
              Annie Cynthia B
            </h1>
            <p className="text-gray-300 text-lg leading-8 mb-8">
              Motivated and detail-oriented Computer Technology graduate with hands-on experience in AWS Cloud, CI/CD automation, Docker, Kubernetes, Infrastructure as Code, and observability tools.
            </p>

            <div className="flex flex-wrap gap-4">
              <a
                href="mailto:anniecynthia134@gmail.com"
                className="px-6 py-3 rounded-2xl bg-white text-black font-semibold hover:scale-105 transition"
              >
                Contact Me
              </a>
<a 
  href="https://mail.google.com/mail/?view=cm&to=anniecynthia134@gmail.com"
  target="_blank"
  className="text-gray-400 mt-4 hover:text-white transition"
>
  anniecynthia134@gmail.com
</a>
              <a
                href="https://www.linkedin.com/in/annie-cynthia-b-aa6516285"
                target="_blank"
                className="px-6 py-3 rounded-2xl border border-gray-700 hover:bg-gray-900 transition"
              >
                LinkedIn
              </a>
            </div>
          </div>

          <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-3xl p-8 border border-gray-700 shadow-2xl">
            <h2 className="text-2xl font-semibold mb-6">Core Expertise</h2>

            <div className="grid grid-cols-2 gap-4 text-sm">
              {[
                'AWS',
                'Docker',
                'Kubernetes',
                'Terraform',
                'Ansible',
                'Jenkins',
                'GitHub Actions',
                'CloudFormation',
                'Prometheus',
                'Grafana',
                'OpenTelemetry',
                'Linux'
              ].map((skill) => (
                <div
                  key={skill}
                  className="bg-black/40 border border-gray-700 rounded-2xl px-4 py-3 text-center"
                >
                  {skill}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="px-8 py-16 bg-zinc-950">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-10">Technical Skills</h2>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-black border border-gray-800 rounded-3xl p-6">
              <h3 className="text-xl font-semibold mb-4">Cloud & DevOps</h3>
              <ul className="space-y-2 text-gray-300">
                <li>AWS EC2</li>
                <li>S3</li>
                <li>IAM</li>
                <li>VPC</li>
                <li>CloudFront</li>
                <li>CodePipeline</li>
              </ul>
            </div>

            <div className="bg-black border border-gray-800 rounded-3xl p-6">
              <h3 className="text-xl font-semibold mb-4">Automation & IaC</h3>
              <ul className="space-y-2 text-gray-300">
                <li>Jenkins</li>
                <li>GitHub Actions</li>
                <li>Terraform</li>
                <li>Ansible</li>
                <li>CloudFormation</li>
                <li>Docker</li>
              </ul>
            </div>

            <div className="bg-black border border-gray-800 rounded-3xl p-6">
              <h3 className="text-xl font-semibold mb-4">Monitoring</h3>
              <ul className="space-y-2 text-gray-300">
                <li>Prometheus</li>
                <li>Grafana</li>
                <li>Jaeger</li>
                <li>Loki</li>
                <li>CloudWatch</li>
                <li>OpenTelemetry</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="px-8 py-20">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12">Projects</h2>

          <div className="space-y-8">
            <div className="bg-zinc-950 border border-gray-800 rounded-3xl p-8">
              <h3 className="text-2xl font-semibold mb-4">
                Static Website Hosting with Amazon S3 + CloudFront
              </h3>
              <p className="text-gray-300 leading-8">
                Built and deployed a fully static website using Amazon S3 and CloudFront CDN with optimized caching, custom domain configuration using Route 53, and secure bucket access policies.
              </p>
            </div>

            <div className="bg-zinc-950 border border-gray-800 rounded-3xl p-8">
              <h3 className="text-2xl font-semibold mb-4">
                CI/CD Pipeline with Jenkins, Docker, Kubernetes & Ansible
              </h3>
              <p className="text-gray-300 leading-8">
                Developed an automated CI/CD workflow using Jenkins, GitHub Webhooks, Docker, Kubernetes, and Ansible for seamless application deployment with rolling updates and real-time notifications.
              </p>
            </div>

            <div className="bg-zinc-950 border border-gray-800 rounded-3xl p-8">
              <h3 className="text-2xl font-semibold mb-4">
                End-to-End Observability using OpenTelemetry
              </h3>
              <p className="text-gray-300 leading-8">
                Implemented observability for microservices applications using OpenTelemetry, Prometheus, Grafana, Jaeger, and Loki to monitor logs, metrics, and distributed traces efficiently.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="px-8 py-20 bg-zinc-950">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8">
          <div className="bg-black border border-gray-800 rounded-3xl p-8">
            <h2 className="text-3xl font-bold mb-6">Education</h2>
            <h3 className="text-xl font-semibold mb-2">
              Bachelor of Science in Computer Technology
            </h3>
            <p className="text-gray-300">
              KG College of Arts and Science, Coimbatore
            </p>
            <p className="text-gray-500 mt-2">2022 – 2025</p>
          </div>

          <div className="bg-black border border-gray-800 rounded-3xl p-8">
            <h2 className="text-3xl font-bold mb-6">Certification</h2>
            <h3 className="text-xl font-semibold mb-2">
              AWS DevOps Certification
            </h3>
            <p className="text-gray-300">FITA Academy, Coimbatore</p>
            <p className="text-gray-500 mt-2">Completed in 2025</p>
          </div>
        </div>
      </section>

      <footer className="px-8 py-10 border-t border-gray-800 text-center text-gray-400">
        <p>© 2026 Annie Cynthia B • DevOps & Cloud Portfolio</p>
      </footer>
    </div>
  )
}
