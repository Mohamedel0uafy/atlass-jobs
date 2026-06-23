<?php

namespace Database\Seeders;

use App\Models\Application;
use App\Models\Company;
use App\Models\Interview;
use App\Models\JobOffer;
use App\Models\Profile;
use App\Models\User;
use Illuminate\Database\Seeder;

class DemoDataSeeder extends Seeder
{
    public function run(): void
    {
        // ── Enterprise users with Moroccan companies ──────────────────────
        $enterprises = [
            [
                'user' => ['name' => 'Souss Agro Export', 'email' => 'rh@soussagro.ma', 'password' => 'Demo@1234', 'role' => 'enterprise'],
                'company' => [
                    'company_name' => 'Souss Agro Export SARL',
                    'sector' => 'Agriculture & Agroalimentaire',
                    'rc_number' => 'RC-AGD-2018-4521',
                    'address' => 'Zone Industrielle Ait Melloul, Lot 12',
                    'city' => 'Agadir',
                    'phone' => '+212 528 24 15 60',
                    'website' => 'www.soussagro.ma',
                    'description' => 'Leader dans l\'exportation de fruits et légumes de la région Souss-Massa vers l\'Europe et le Moyen-Orient.',
                    'approval_status' => 'approved',
                ],
            ],
            [
                'user' => ['name' => 'Taroudant Tech Solutions', 'email' => 'contact@taroudanttech.ma', 'password' => 'Demo@1234', 'role' => 'enterprise'],
                'company' => [
                    'company_name' => 'Taroudant Tech Solutions',
                    'sector' => 'Technologies de l\'Information',
                    'rc_number' => 'RC-TRD-2020-1187',
                    'address' => 'Avenue Mohammed V, Immeuble Al Amal',
                    'city' => 'Taroudant',
                    'phone' => '+212 528 85 22 40',
                    'website' => 'www.taroudanttech.ma',
                    'description' => 'Société spécialisée dans le développement de solutions numériques pour les PME marocaines.',
                    'approval_status' => 'approved',
                ],
            ],
            [
                'user' => ['name' => 'Massa Pêche Industries', 'email' => 'drh@massapeche.ma', 'password' => 'Demo@1234', 'role' => 'enterprise'],
                'company' => [
                    'company_name' => 'Massa Pêche Industries SA',
                    'sector' => 'Pêche & Industrie Maritime',
                    'rc_number' => 'RC-AGD-2015-8834',
                    'address' => 'Port de Sidi Ifni, Zone Industrielle',
                    'city' => 'Sidi Melloul',
                    'phone' => '+212 528 78 33 10',
                    'website' => 'www.massapeche.ma',
                    'description' => 'Transformation et exportation de produits de la mer. Certifiée ISO 22000 et MSC.',
                    'approval_status' => 'approved',
                ],
            ],
            [
                'user' => ['name' => 'Inezgane Logistics', 'email' => 'rh@inezganelogistics.ma', 'password' => 'Demo@1234', 'role' => 'enterprise'],
                'company' => [
                    'company_name' => 'Inezgane Logistics & Transport',
                    'sector' => 'Transport & Logistique',
                    'rc_number' => 'RC-AGD-2019-3302',
                    'address' => 'Route de Tiznit Km 3, Inezgane',
                    'city' => 'Inezgane',
                    'phone' => '+212 528 33 44 55',
                    'website' => 'www.inezganelogistics.ma',
                    'description' => 'Opérateur logistique régional couvrant tout le Souss-Massa et le Sud marocain.',
                    'approval_status' => 'approved',
                ],
            ],
        ];

        $enterpriseUsers = [];
        foreach ($enterprises as $data) {
            $user = User::firstOrCreate(['email' => $data['user']['email']], [
                'name' => $data['user']['name'],
                'password' => $data['user']['password'],
                'role' => 'enterprise',
                'is_active' => true,
                'email_verified_at' => now(),
            ]);
            Company::firstOrCreate(['user_id' => $user->id], array_merge($data['company'], [
                'user_id' => $user->id,
                'approved_at' => now(),
            ]));
            $enterpriseUsers[] = $user;
        }

        // ── Candidate users with Moroccan profiles ────────────────────────
        $candidates = [
            [
                'user' => ['name' => 'Youssef Ait Brahim', 'email' => 'youssef.aitbrahim@gmail.com', 'password' => 'Demo@1234'],
                'profile' => [
                    'full_name' => 'Youssef Ait Brahim',
                    'phone' => '+212 661 23 45 67',
                    'city' => 'Agadir',
                    'date_of_birth' => '1998-03-15',
                    'category_id' => 1,
                    'bio' => 'Développeur web passionné, spécialisé en React et Laravel. Diplômé de l\'ENSA Agadir.',
                    'skills' => ['React', 'Laravel', 'MySQL', 'Git', 'JavaScript'],
                    'education' => [['degree' => 'Licence Informatique', 'school' => 'ENSA Agadir', 'year' => '2021']],
                    'work_experience' => [['title' => 'Développeur Junior', 'company' => 'Agadir Digital', 'duration' => '1 an', 'description' => 'Développement d\'applications web']],
                ],
            ],
            [
                'user' => ['name' => 'Fatima Zahra Benali', 'email' => 'fz.benali@outlook.com', 'password' => 'Demo@1234'],
                'profile' => [
                    'full_name' => 'Fatima Zahra Benali',
                    'phone' => '+212 662 34 56 78',
                    'city' => 'Taroudant',
                    'date_of_birth' => '1997-07-22',
                    'category_id' => 7,
                    'bio' => 'Chargée de marketing digital avec 2 ans d\'expérience dans le secteur agroalimentaire.',
                    'skills' => ['Marketing Digital', 'SEO', 'Réseaux Sociaux', 'Adobe Photoshop', 'Google Ads'],
                    'education' => [['degree' => 'Master Marketing', 'school' => 'Université Ibn Zohr', 'year' => '2022']],
                    'work_experience' => [['title' => 'Chargée Marketing', 'company' => 'Coopérative Argan Souss', 'duration' => '2 ans', 'description' => 'Gestion des campagnes digitales']],
                ],
            ],
            [
                'user' => ['name' => 'Hamza Ouchen', 'email' => 'hamza.ouchen@gmail.com', 'password' => 'Demo@1234'],
                'profile' => [
                    'full_name' => 'Hamza Ouchen',
                    'phone' => '+212 663 45 67 89',
                    'city' => 'Inezgane',
                    'date_of_birth' => '1996-11-08',
                    'category_id' => 3,
                    'bio' => 'Ingénieur en génie civil, spécialisé dans les projets d\'infrastructure hydraulique.',
                    'skills' => ['AutoCAD', 'BIM', 'Béton Armé', 'Hydraulique', 'MS Project'],
                    'education' => [['degree' => 'Ingénieur Génie Civil', 'school' => 'École Hassania des Travaux Publics', 'year' => '2020']],
                    'work_experience' => [['title' => 'Ingénieur Travaux', 'company' => 'ONEE Agadir', 'duration' => '3 ans', 'description' => 'Supervision de chantiers hydrauliques']],
                ],
            ],
            [
                'user' => ['name' => 'Khadija Moussaoui', 'email' => 'khadija.moussaoui@gmail.com', 'password' => 'Demo@1234'],
                'profile' => [
                    'full_name' => 'Khadija Moussaoui',
                    'phone' => '+212 664 56 78 90',
                    'city' => 'Agadir',
                    'date_of_birth' => '1999-05-30',
                    'category_id' => 6,
                    'bio' => 'Comptable diplômée, maîtrise des logiciels Sage et Ciel Compta. Bilingue français-arabe.',
                    'skills' => ['Comptabilité', 'Sage 100', 'Fiscalité Marocaine', 'Excel', 'Paie'],
                    'education' => [['degree' => 'DUT Comptabilité', 'school' => 'ISTA Agadir', 'year' => '2021']],
                    'work_experience' => [['title' => 'Comptable', 'company' => 'Cabinet Alami & Associés', 'duration' => '2 ans', 'description' => 'Tenue de comptabilité pour PME']],
                ],
            ],
            [
                'user' => ['name' => 'Omar Tachfine', 'email' => 'omar.tachfine@gmail.com', 'password' => 'Demo@1234'],
                'profile' => [
                    'full_name' => 'Omar Tachfine',
                    'phone' => '+212 665 67 89 01',
                    'city' => 'Tiznit',
                    'date_of_birth' => '1995-09-14',
                    'category_id' => 2,
                    'bio' => 'Commercial expérimenté dans la grande distribution et l\'export de produits agricoles.',
                    'skills' => ['Vente B2B', 'Négociation', 'CRM', 'Export', 'Anglais professionnel'],
                    'education' => [['degree' => 'Licence Commerce International', 'school' => 'ENCG Agadir', 'year' => '2018']],
                    'work_experience' => [['title' => 'Responsable Commercial', 'company' => 'Maroc Primeurs', 'duration' => '4 ans', 'description' => 'Développement du portefeuille clients Europe']],
                ],
            ],
        ];

        $candidateUsers = [];
        foreach ($candidates as $data) {
            $user = User::firstOrCreate(['email' => $data['user']['email']], [
                'name' => $data['user']['name'],
                'password' => $data['user']['password'],
                'role' => 'candidate',
                'is_active' => true,
                'email_verified_at' => now(),
            ]);
            Profile::firstOrCreate(['user_id' => $user->id], array_merge($data['profile'], [
                'user_id' => $user->id,
                'skills' => $data['profile']['skills'],
                'education' => $data['profile']['education'],
                'work_experience' => $data['profile']['work_experience'],
            ]));
            $candidateUsers[] = $user;
        }

        // ── Job Offers ────────────────────────────────────────────────────
        $jobOffers = [
            [
                'user_id' => $enterpriseUsers[0]->id,
                'title' => 'Technicien Qualité Agroalimentaire',
                'description' => "Nous recherchons un technicien qualité pour rejoindre notre équipe de contrôle qualité.\n\nMissions :\n- Contrôle qualité des produits à l'export\n- Mise en place et suivi des procédures HACCP\n- Rédaction des rapports d'analyse\n- Coordination avec les équipes de production\n\nProfil recherché :\n- Formation en agroalimentaire ou qualité\n- Connaissance des normes ISO 22000\n- Rigueur et sens de l'organisation",
                'category_id' => 3,
                'city' => 'Agadir',
                'type' => 'CDI',
                'deadline' => now()->addMonths(2)->toDateString(),
                'skills_required' => ['HACCP', 'ISO 22000', 'Contrôle Qualité', 'Microbiologie'],
                'status' => 'approved',
            ],
            [
                'user_id' => $enterpriseUsers[0]->id,
                'title' => 'Responsable Export Europe',
                'description' => "Poste clé au sein de notre direction commerciale internationale.\n\nMissions :\n- Développement et fidélisation du portefeuille clients européens\n- Négociation des contrats d'export\n- Suivi des expéditions et de la logistique\n- Veille concurrentielle sur les marchés cibles\n\nProfil :\n- Expérience 3+ ans en commerce international\n- Maîtrise du français, anglais et espagnol\n- Connaissance du secteur fruits & légumes appréciée",
                'category_id' => 2,
                'city' => 'Agadir',
                'type' => 'CDI',
                'deadline' => now()->addMonths(3)->toDateString(),
                'skills_required' => ['Export', 'Négociation', 'Anglais', 'Espagnol', 'Commerce International'],
                'status' => 'approved',
            ],
            [
                'user_id' => $enterpriseUsers[1]->id,
                'title' => 'Développeur Full Stack React/Node.js',
                'description' => "Rejoignez notre équipe tech en pleine croissance !\n\nMissions :\n- Développement de nouvelles fonctionnalités sur nos plateformes SaaS\n- Maintenance et optimisation du code existant\n- Participation aux revues de code et aux sprints Agile\n- Collaboration avec les équipes design et produit\n\nStack technique :\n- Frontend : React, TypeScript, Tailwind CSS\n- Backend : Node.js, Express, PostgreSQL\n- DevOps : Docker, CI/CD GitLab",
                'category_id' => 1,
                'city' => 'Taroudant',
                'type' => 'CDI',
                'deadline' => now()->addMonths(2)->toDateString(),
                'skills_required' => ['React', 'Node.js', 'TypeScript', 'PostgreSQL', 'Docker'],
                'status' => 'approved',
            ],
            [
                'user_id' => $enterpriseUsers[1]->id,
                'title' => 'Stagiaire Développeur Mobile Flutter',
                'description' => "Stage de fin d'études dans une startup tech dynamique.\n\nMissions :\n- Développement d'une application mobile cross-platform\n- Tests et débogage\n- Documentation technique\n\nProfil :\n- Étudiant en informatique (Bac+4/5)\n- Connaissance de Flutter ou Dart\n- Autonomie et curiosité",
                'category_id' => 1,
                'city' => 'Taroudant',
                'type' => 'Stage',
                'deadline' => now()->addMonths(1)->toDateString(),
                'skills_required' => ['Flutter', 'Dart', 'Mobile', 'Firebase'],
                'status' => 'approved',
            ],
            [
                'user_id' => $enterpriseUsers[2]->id,
                'title' => 'Technicien de Maintenance Industrielle',
                'description' => "Poste basé sur notre site de transformation à Sidi Melloul.\n\nMissions :\n- Maintenance préventive et curative des équipements de production\n- Diagnostic et réparation des pannes électriques et mécaniques\n- Suivi des indicateurs de performance des machines\n- Respect des normes de sécurité alimentaire\n\nProfil :\n- BTS Maintenance Industrielle ou équivalent\n- Expérience en industrie agroalimentaire souhaitée\n- Disponibilité pour travail en 3x8",
                'category_id' => 3,
                'city' => 'Sidi Melloul',
                'type' => 'CDI',
                'deadline' => now()->addMonths(2)->toDateString(),
                'skills_required' => ['Maintenance Industrielle', 'Électromécanique', 'Pneumatique', 'GMAO'],
                'status' => 'approved',
            ],
            [
                'user_id' => $enterpriseUsers[2]->id,
                'title' => 'Contrôleur de Gestion',
                'description' => "Nous renforçons notre direction financière avec un profil analytique.\n\nMissions :\n- Élaboration et suivi des budgets\n- Analyse des écarts et reporting mensuel\n- Optimisation des coûts de production\n- Participation aux clôtures comptables\n\nProfil :\n- Master Finance/Contrôle de Gestion\n- Maîtrise d'Excel avancé et Power BI\n- 2 ans d'expérience minimum",
                'category_id' => 6,
                'city' => 'Sidi Melloul',
                'type' => 'CDI',
                'deadline' => now()->addMonths(3)->toDateString(),
                'skills_required' => ['Contrôle de Gestion', 'Excel', 'Power BI', 'Comptabilité Analytique'],
                'status' => 'approved',
            ],
            [
                'user_id' => $enterpriseUsers[3]->id,
                'title' => 'Chauffeur Poids Lourd International',
                'description' => "Poste de chauffeur pour liaisons Maroc-Europe.\n\nMissions :\n- Transport de marchandises sur les axes Maroc-Espagne-France\n- Respect des délais et des réglementations douanières\n- Entretien courant du véhicule\n- Gestion des documents de transport\n\nProfil :\n- Permis CE + FIMO/FCO à jour\n- Carte conducteur valide\n- Expérience 2 ans minimum en transport international",
                'category_id' => 2,
                'city' => 'Inezgane',
                'type' => 'CDI',
                'deadline' => now()->addMonths(2)->toDateString(),
                'skills_required' => ['Permis CE', 'Transport International', 'Douane', 'Tachygraphe'],
                'status' => 'approved',
            ],
            [
                'user_id' => $enterpriseUsers[3]->id,
                'title' => 'Responsable RH & Paie',
                'description' => "Nous cherchons un(e) RH polyvalent(e) pour gérer notre capital humain.\n\nMissions :\n- Gestion de la paie (150 salariés)\n- Recrutement et intégration\n- Relations sociales et disciplinaires\n- Formation et développement des compétences\n- Veille juridique droit du travail marocain\n\nProfil :\n- Master RH ou Droit Social\n- Maîtrise du Code du Travail marocain\n- Expérience 3 ans en gestion RH",
                'category_id' => 8,
                'city' => 'Inezgane',
                'type' => 'CDI',
                'deadline' => now()->addMonths(3)->toDateString(),
                'skills_required' => ['Gestion RH', 'Paie', 'Droit du Travail', 'Recrutement', 'SIRH'],
                'status' => 'approved',
            ],
        ];

        $createdJobs = [];
        foreach ($jobOffers as $jobData) {
            $existing = JobOffer::where('title', $jobData['title'])->where('user_id', $jobData['user_id'])->first();
            if (!$existing) {
                $createdJobs[] = JobOffer::create($jobData);
            } else {
                $createdJobs[] = $existing;
            }
        }

        // ── Applications (candidates applying to jobs) ────────────────────
        $applicationPairs = [
            [$candidateUsers[0], $createdJobs[2], 'Je suis très motivé par ce poste et ma maîtrise de React correspond parfaitement à vos besoins.'],
            [$candidateUsers[0], $createdJobs[3], 'Stage idéal pour approfondir mes compétences mobile.'],
            [$candidateUsers[1], $createdJobs[1], 'Mon expérience en marketing digital et ma connaissance du secteur export sont des atouts majeurs.'],
            [$candidateUsers[2], $createdJobs[4], 'Ingénieur avec 3 ans d\'expérience en maintenance industrielle, je suis disponible immédiatement.'],
            [$candidateUsers[3], $createdJobs[5], 'Comptable avec maîtrise de Sage et de la fiscalité marocaine, je souhaite évoluer vers le contrôle de gestion.'],
            [$candidateUsers[4], $createdJobs[1], 'Fort de 4 ans en commerce international, je suis prêt à développer vos marchés européens.'],
            [$candidateUsers[4], $createdJobs[6], 'Expérience en logistique et transport, permis CE en cours de renouvellement.'],
        ];

        $createdApplications = [];
        foreach ($applicationPairs as [$candidate, $job, $letter]) {
            $existing = Application::where('user_id', $candidate->id)->where('job_offer_id', $job->id)->first();
            if (!$existing) {
                $createdApplications[] = Application::create([
                    'user_id'      => $candidate->id,
                    'job_offer_id' => $job->id,
                    'cover_letter' => $letter,
                    'status'       => 'pending',
                ]);
            } else {
                $createdApplications[] = $existing;
            }
        }

        // ── Interviews for some accepted applications ─────────────────────
        // Accept first 2 applications and schedule interviews
        if (isset($createdApplications[0])) {
            $createdApplications[0]->update(['status' => 'accepted']);
            Interview::firstOrCreate(['application_id' => $createdApplications[0]->id], [
                'application_id' => $createdApplications[0]->id,
                'scheduled_at'   => now()->addDays(5)->setHour(10)->setMinute(0),
                'location'       => 'Taroudant Tech Solutions, Avenue Mohammed V',
                'notes'          => 'Entretien technique + présentation d\'un projet personnel',
                'scheduled_by'   => $enterpriseUsers[1]->id,
            ]);
        }

        if (isset($createdApplications[2])) {
            $createdApplications[2]->update(['status' => 'interview_scheduled']);
            Interview::firstOrCreate(['application_id' => $createdApplications[2]->id], [
                'application_id' => $createdApplications[2]->id,
                'scheduled_at'   => now()->addDays(8)->setHour(14)->setMinute(30),
                'location'       => 'Souss Agro Export, Zone Industrielle Ait Melloul',
                'notes'          => 'Apporter CV et références professionnelles',
                'scheduled_by'   => $enterpriseUsers[0]->id,
            ]);
        }

        if (isset($createdApplications[5])) {
            $createdApplications[5]->update(['status' => 'interview_scheduled']);
            Interview::firstOrCreate(['application_id' => $createdApplications[5]->id], [
                'application_id' => $createdApplications[5]->id,
                'scheduled_at'   => now()->addDays(3)->setHour(9)->setMinute(0),
                'location'       => 'Souss Agro Export, Salle de réunion RH',
                'notes'          => 'Test de langue anglais/espagnol prévu',
                'scheduled_by'   => $enterpriseUsers[0]->id,
            ]);
        }

        $this->command->info('Données de démonstration marocaines créées avec succès !');
        $this->command->info('- ' . count($enterprises) . ' entreprises');
        $this->command->info('- ' . count($candidates) . ' candidats avec profils');
        $this->command->info('- ' . count($jobOffers) . ' offres d\'emploi');
        $this->command->info('- ' . count($applicationPairs) . ' candidatures');
        $this->command->info('- 3 entretiens planifiés');
    }
}
