'use client';

import {
  RadialBarChart,
  RadialBar,
  PolarAngleAxis,
  ResponsiveContainer,
} from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

type SimilarityResultProps = {
  score: number;
  areSimilar: boolean;
};

export default function SimilarityResult({ score, areSimilar }: SimilarityResultProps) {
  const percentage = Math.round(score * 100);
  const data = [{ name: 'similarity', value: percentage }];
  const barColor = areSimilar ? 'hsl(var(--primary))' : 'hsl(var(--destructive))';

  return (
    <Card className="w-full max-w-lg mx-auto animate-in fade-in-0 zoom-in-95 duration-500">
      <CardHeader>
        <CardTitle className="text-center font-headline text-2xl">
          Analysis Complete
        </CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col items-center gap-4">
        <div className="w-48 h-48">
          <ResponsiveContainer width="100%" height="100%">
            <RadialBarChart
              innerRadius="80%"
              outerRadius="100%"
              barSize={12}
              data={data}
              startAngle={90}
              endAngle={-270}
            >
              <PolarAngleAxis type="number" domain={[0, 100]} tick={false} />
              <RadialBar
                background={{ fill: 'hsl(var(--muted))' }}
                dataKey="value"
                cornerRadius={10}
                fill={barColor}
              />
              <text
                x="50%"
                y="50%"
                textAnchor="middle"
                dominantBaseline="middle"
                className="text-4xl font-bold font-headline fill-foreground"
              >
                {`${percentage}%`}
              </text>
            </RadialBarChart>
          </ResponsiveContainer>
        </div>
        <p className="text-2xl font-bold font-headline">
          {percentage}% Similar
        </p>
        <p
          className={`text-lg font-semibold px-4 py-2 rounded-md ${
            areSimilar ? 'bg-primary/20 text-primary-foreground' : 'bg-destructive/20 text-destructive'
          }`}
        >
          {areSimilar
            ? 'These images are considered similar.'
            : 'These images are not considered similar.'}
        </p>
      </CardContent>
    </Card>
  );
}
