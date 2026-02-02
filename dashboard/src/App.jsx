import React, { useState, useEffect } from 'react';
import {
  MantineProvider,
  AppShell,
  Title,
  Container,
  Grid,
  Card,
  Text,
  Badge,
  Group,
  Stack,
  Avatar,
  Table,
  Progress,
  Select,
  TextInput,
  Paper,
  Tooltip,
  ThemeIcon,
  Tabs,
  RingProgress,
  SimpleGrid,
  Button,
} from '@mantine/core';
import {
  IconTrophy,
  IconFlame,
  IconLeaf,
  IconUsers,
  IconSearch,
  IconMedal,
  IconCrown,
  IconStar,
  IconBriefcase,
  IconSchool,
  IconCertificate,
  IconMapPin,
  IconMail,
  IconPhone,
  IconShare,
} from '@tabler/icons-react';

// Mock data - Replace with actual API calls
import candidatesData from './candidates.json';
import evaluationsData from './evaluations.json';

function App() {
  const [candidates, setCandidates] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTier, setSelectedTier] = useState('all');

  useEffect(() => {
    // Combine candidate and evaluation data
    const combinedData = candidatesData.map(candidate => {
      const evaluation = evaluationsData.find(e => e.candidate_id === candidate.id);
      
      const overallScore = evaluation
        ? (
            parseFloat(evaluation.crisis_management_score) +
            parseFloat(evaluation.sustainability_score) +
            parseFloat(evaluation.team_motivation_score)
          ) / 3
        : 0;

      let tier = 'D';
      if (overallScore >= 90) tier = 'S';
      else if (overallScore >= 80) tier = 'A';
      else if (overallScore >= 70) tier = 'B';
      else if (overallScore >= 60) tier = 'C';

      return {
        ...candidate,
        evaluation,
        overallScore: parseFloat(overallScore.toFixed(2)),
        tier,
      };
    });

    // Sort by overall score
    const sorted = combinedData.sort((a, b) => b.overallScore - a.overallScore);
    
    // Add rank position
    const ranked = sorted.map((candidate, index) => ({
      ...candidate,
      rank: index + 1,
    }));

    setCandidates(ranked);
  }, []);

  const filteredCandidates = candidates.filter(candidate => {
    const matchesSearch = candidate.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          candidate.email.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesTier = selectedTier === 'all' || candidate.tier === selectedTier;
    return matchesSearch && matchesTier;
  });

  const getTierColor = (tier) => {
    const colors = {
      S: 'gold',
      A: 'green',
      B: 'blue',
      C: 'orange',
      D: 'red',
    };
    return colors[tier] || 'gray';
  };

  const getRankIcon = (rank) => {
    if (rank === 1) return <IconCrown size={24} color="gold" />;
    if (rank === 2) return <IconMedal size={24} color="silver" />;
    if (rank === 3) return <IconMedal size={24} color="#CD7F32" />;
    return <IconStar size={20} color="gray" />;
  };

  const topCandidates = candidates.slice(0, 10);

  return (
    <MantineProvider theme={{ colorScheme: 'light' }}>
      <AppShell padding="md" header={{ height: 90 }}>
        <AppShell.Header>
          <div style={{ backgroundColor: '#228be6', height: '100%', display: 'flex', alignItems: 'center', padding: '0 16px' }}>
            <Group justify="space-between" style={{ width: '100%' }}>
              <Group>
                <ThemeIcon size="xl" radius="md" variant="light" color="yellow">
                  <IconTrophy size={28} />
                </ThemeIcon>
                <div>
                  <Title order={2} style={{ color: 'white' }}>
                    Recycling Manager Candidate Rankings
                  </Title>
                  <Text size="sm" style={{ color: '#E7F5FF' }}>
                    Production Line Manager Position
                  </Text>
                </div>
              </Group>
            </Group>
          </div>
        </AppShell.Header>
          <AppShell.Main>
            <Container size="xl">
            <Tabs defaultValue="leaderboard">
              <Tabs.List mb="xl">
                <Tabs.Tab value="leaderboard" icon={<IconTrophy size={16} />}>
                  Leaderboard
                </Tabs.Tab>
                <Tabs.Tab value="heatmap" icon={<IconFlame size={16} />}>
                  Skills Heatmap
                </Tabs.Tab>
                <Tabs.Tab value="all-candidates" icon={<IconUsers size={16} />}>
                  All Candidates
                </Tabs.Tab>
              </Tabs.List>

              {/* Leaderboard Tab */}
              <Tabs.Panel value="leaderboard">
                <Stack spacing="lg">
                  <Card shadow="sm" p="lg" radius="md" withBorder>
                    <Title order={3} mb="md">
                      🏆 Top 10 Candidates
                    </Title>
                    <Table striped highlightOnHover>
                      <thead>
                        <tr>
                          <th>Rank</th>
                          <th>Candidate</th>
                          <th>Overall Score</th>
                          <th>Tier</th>
                          <th>Crisis Mgmt</th>
                          <th>Sustainability</th>
                          <th>Team Motivation</th>
                          <th>Experience</th>
                        </tr>
                      </thead>
                      <tbody>
                        {topCandidates.map(candidate => (
                          <tr key={candidate.id}>
                            <td>
                              <Group spacing={5}>
                                {getRankIcon(candidate.rank)}
                                <Text weight={candidate.rank <= 3 ? 700 : 400}>
                                  #{candidate.rank}
                                </Text>
                              </Group>
                            </td>
                            <td>
                              <Group>
                                <Avatar color="blue" radius="xl">
                                  {candidate.name.split(' ').map(n => n[0]).join('')}
                                </Avatar>
                                <div>
                                  <Text size="sm" weight={500}>
                                    {candidate.name}
                                  </Text>
                                  <Text size="xs" color="dimmed">
                                    {candidate.current_position}
                                  </Text>
                                </div>
                              </Group>
                            </td>
                            <td>
                              <Badge
                                size="lg"
                                variant="gradient"
                                gradient={{ from: 'teal', to: 'blue' }}
                              >
                                {candidate.overallScore.toFixed(1)}
                              </Badge>
                            </td>
                            <td>
                              <Badge size="lg" color={getTierColor(candidate.tier)}>
                                Tier {candidate.tier}
                              </Badge>
                            </td>
                            <td>
                              <Progress
                                value={candidate.evaluation?.crisis_management_score || 0}
                                color="red"
                                size="lg"
                                label={`${parseFloat(candidate.evaluation?.crisis_management_score || 0).toFixed(0)}%`}
                              />
                            </td>
                            <td>
                              <Progress
                                value={candidate.evaluation?.sustainability_score || 0}
                                color="green"
                                size="lg"
                                label={`${parseFloat(candidate.evaluation?.sustainability_score || 0).toFixed(0)}%`}
                              />
                            </td>
                            <td>
                              <Progress
                                value={candidate.evaluation?.team_motivation_score || 0}
                                color="blue"
                                size="lg"
                                label={`${parseFloat(candidate.evaluation?.team_motivation_score || 0).toFixed(0)}%`}
                              />
                            </td>
                            <td>
                              <Badge variant="light">{candidate.years_experience} yrs</Badge>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </Table>
                  </Card>

                  {/* Top 3 Detailed Cards */}
                  <SimpleGrid cols={3} spacing="lg" breakpoints={[{ maxWidth: 'md', cols: 1 }]}>
                    {topCandidates.slice(0, 3).map(candidate => (
                      <CandidateCard key={candidate.id} candidate={candidate} />
                    ))}
                  </SimpleGrid>
                </Stack>
              </Tabs.Panel>

              {/* Skills Heatmap Tab */}
              <Tabs.Panel value="heatmap">
                <Card shadow="sm" p="lg" radius="md" withBorder>
                  <Title order={3} mb="lg">
                    Skills Performance Heatmap
                  </Title>
                  <Table style={{ tableLayout: 'fixed', width: '100%' }}>
                    <colgroup>
                      <col style={{ width: '90px' }} />
                      <col style={{ width: '240px' }} />
                      <col style={{ width: '200px' }} />
                      <col style={{ width: '200px' }} />
                      <col style={{ width: '200px' }} />
                    </colgroup>
                    <thead>
                      <tr>
                        <th style={{ width: '90px', textAlign: 'left', padding: '8px 12px' }}>Rank</th>
                        <th style={{ width: '240px', textAlign: 'left', padding: '8px 12px' }}>Candidate</th>
                        <th style={{ width: '200px' }}>Crisis Management</th>
                        <th style={{ width: '200px' }}>Sustainability</th>
                        <th style={{ width: '200px' }}>Team Motivation</th>
                      </tr>
                    </thead>
                    <tbody>
                      {topCandidates.map(candidate => (
                        <tr key={candidate.id}>
                          <td style={{ width: '90px', padding: '8px 12px' }}>#{candidate.rank}</td>
                          <td style={{ width: '240px', padding: '8px 12px' }}>
                            <Text size="sm" weight={500} style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                              {candidate.name}
                            </Text>
                          </td>
                          <td>
                            <HeatmapCell
                              score={parseFloat(candidate.evaluation?.crisis_management_score || 0)}
                              icon={<IconFlame size={16} />}
                            />
                          </td>
                          <td>
                            <HeatmapCell
                              score={parseFloat(candidate.evaluation?.sustainability_score || 0)}
                              icon={<IconLeaf size={16} />}
                            />
                          </td>
                          <td>
                            <HeatmapCell
                              score={parseFloat(candidate.evaluation?.team_motivation_score || 0)}
                              icon={<IconUsers size={16} />}
                            />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </Table>
                </Card>
              </Tabs.Panel>

              {/* All Candidates Tab */}
              <Tabs.Panel value="all-candidates">
                <Stack spacing="md">
                  <Group>
                    <TextInput
                      placeholder="Search candidates..."
                      icon={<IconSearch size={16} />}
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      style={{ flex: 1 }}
                    />
                    <Select
                      placeholder="Filter by tier"
                      value={selectedTier}
                      onChange={setSelectedTier}
                      data={[
                        { value: 'all', label: 'All Tiers' },
                        { value: 'S', label: 'Tier S' },
                        { value: 'A', label: 'Tier A' },
                        { value: 'B', label: 'Tier B' },
                        { value: 'C', label: 'Tier C' },
                        { value: 'D', label: 'Tier D' },
                      ]}
                      style={{ width: 200 }}
                    />
                  </Group>

                  <SimpleGrid cols={2} spacing="md" breakpoints={[{ maxWidth: 'md', cols: 1 }]}>
                    {filteredCandidates.map(candidate => (
                      <CandidateCard key={candidate.id} candidate={candidate} detailed />
                    ))}
                  </SimpleGrid>
                </Stack>
              </Tabs.Panel>
            </Tabs>
          </Container> 
          </AppShell.Main>
         </AppShell> 
    </MantineProvider>
  );
}

function HeatmapCell({ score, icon }) {
  const getColor = (score) => {
    if (score >= 90) return '#37B24D';
    if (score >= 80) return '#74C0FC';
    if (score >= 70) return '#FFD43B';
    if (score >= 60) return '#FF922B';
    return '#FF6B6B';
  };

  return (
    <Paper
      p="xs"
      style={{
        backgroundColor: getColor(score),
        opacity: 0.8,
      }}
    >
      <Group spacing={5} position="apart">
        {icon}
        <Text size="sm" weight={600} color="white">
          {score.toFixed(0)}%
        </Text>
      </Group>
    </Paper>
  );
}

function CandidateCard({ candidate, detailed = false }) {
  const skills = JSON.parse(candidate.skills);
  const certifications = JSON.parse(candidate.certifications);

  const handleShare = async () => {
    const shareText = `Candidate: ${candidate.name}
Rank: #${candidate.rank} • Tier ${candidate.tier}
Role: ${candidate.current_position}
Location: ${candidate.location}
Scores — Crisis: ${parseFloat(candidate.evaluation?.crisis_management_score || 0).toFixed(0)}%, Sustainability: ${parseFloat(candidate.evaluation?.sustainability_score || 0).toFixed(0)}%, Team: ${parseFloat(candidate.evaluation?.team_motivation_score || 0).toFixed(0)}%
Contact: ${candidate.email}`;

    const shareData = {
      title: 'Candidate Recommendation',
      text: shareText,
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(shareText);
        alert('Candidate details copied to clipboard.');
      } else {
        // Very old browsers fallback
        const textarea = document.createElement('textarea');
        textarea.value = shareText;
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
        alert('Candidate details copied to clipboard.');
      }
    } catch (e) {
      console.error('Share failed', e);
      alert('Unable to share at this time.');
    }
  };

  return (
    <Card shadow="md" p="lg" radius="md" withBorder>
      <Group position="apart" mb="xs">
        <Group>
          <Avatar size="lg" radius="xl" color="blue">
            {candidate.name.split(' ').map(n => n[0]).join('')}
          </Avatar>
          <div>
            <Text weight={600} size="lg">
              {candidate.name}
            </Text>
            <Text size="sm" color="dimmed">
              Rank #{candidate.rank}
            </Text>
          </div>
        </Group>
        <Badge size="xl" color={candidate.tier === 'S' ? 'yellow' : candidate.tier === 'A' ? 'green' : 'blue'}>
          Tier {candidate.tier}
        </Badge>
      </Group>

      <Group spacing={5} mb="md">
        <IconBriefcase size={16} />
        <Text size="sm">{candidate.current_position}</Text>
      </Group>

      <Stack spacing="xs" mb="md">
        <Group spacing="xs">
          <IconSchool size={16} color="gray" />
          <Text size="sm" color="dimmed">
            {candidate.education_level} • {candidate.years_experience} years exp
          </Text>
        </Group>
        {detailed && (
          <>
            <Group spacing="xs">
              <IconMapPin size={16} color="gray" />
              <Text size="sm" color="dimmed">
                {candidate.location}
              </Text>
            </Group>
            <Group spacing="xs">
              <IconMail size={16} color="gray" />
              <Text size="sm" color="dimmed">
                {candidate.email}
              </Text>
            </Group>
          </>
        )}
      </Stack>

      <Title order={5} mb="xs">
        Performance Scores
      </Title>
      <SimpleGrid cols={3} mb="md">
        <Tooltip label="Crisis Management">
          <RingProgress
            size={80}
            thickness={8}
            sections={[
              {
                value: parseFloat(candidate.evaluation?.crisis_management_score || 0),
                color: 'red',
              },
            ]}
            label={
              <Text size="xs" align="center" weight={700}>
                {parseFloat(candidate.evaluation?.crisis_management_score || 0).toFixed(0)}
              </Text>
            }
          />
        </Tooltip>
        <Tooltip label="Sustainability">
          <RingProgress
            size={80}
            thickness={8}
            sections={[
              {
                value: parseFloat(candidate.evaluation?.sustainability_score || 0),
                color: 'green',
              },
            ]}
            label={
              <Text size="xs" align="center" weight={700}>
                {parseFloat(candidate.evaluation?.sustainability_score || 0).toFixed(0)}
              </Text>
            }
          />
        </Tooltip>
        <Tooltip label="Team Motivation">
          <RingProgress
            size={80}
            thickness={8}
            sections={[
              {
                value: parseFloat(candidate.evaluation?.team_motivation_score || 0),
                color: 'blue',
              },
            ]}
            label={
              <Text size="xs" align="center" weight={700}>
                {parseFloat(candidate.evaluation?.team_motivation_score || 0).toFixed(0)}
              </Text>
            }
          />
        </Tooltip>
      </SimpleGrid>

      {detailed && (
        <>
          <Title order={6} mb="xs">
            Key Skills
          </Title>
          <Group spacing={5} mb="md">
            {skills.slice(0, 5).map((skill, i) => (
              <Badge key={i} size="sm" variant="light">
                {skill}
              </Badge>
            ))}
          </Group>

          {certifications.length > 0 && (
            <>
              <Group spacing={5} mb="xs">
                <IconCertificate size={16} color="gray" />
                <Title order={6}>Certifications</Title>
              </Group>
              <Stack spacing={3}>
                {certifications.map((cert, i) => (
                  <Text key={i} size="xs" color="dimmed">
                    • {cert}
                  </Text>
                ))}
              </Stack>
            </>
          )}
        </>
      )}
      <Group justify="flex-end" mt="md">
        <Button variant="light" onClick={handleShare}>
          <Group spacing={6}>
            <IconShare size={16} />
            <span>Share Candidate</span>
          </Group>
        </Button>
      </Group>
    </Card>
  );
}

export default App;
