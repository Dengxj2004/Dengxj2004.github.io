export const papersGraphData = {
    nodes: [
        { id: 'paper1', name: 'Deep Learning in Vision', val: 20, group: 'paper' },
        { id: 'paper2', name: 'Transformers for NLP', val: 20, group: 'paper' },
        { id: 'paper3', name: 'Reinforcement Learning', val: 20, group: 'paper' },
        { id: 'ai', name: 'Artificial Intelligence', val: 10, group: 'keyword' },
        { id: 'cv', name: 'Computer Vision', val: 10, group: 'keyword' },
        { id: 'nlp', name: 'NLP', val: 10, group: 'keyword' },
        { id: 'cnn', name: 'CNN', val: 5, group: 'keyword' },
        { id: 'attention', name: 'Attention Mechanism', val: 5, group: 'keyword' },
        { id: 'policy', name: 'Policy Gradient', val: 5, group: 'keyword' },
    ],
    links: [
        { source: 'paper1', target: 'ai' },
        { source: 'paper1', target: 'cv' },
        { source: 'paper1', target: 'cnn' },
        { source: 'paper2', target: 'ai' },
        { source: 'paper2', target: 'nlp' },
        { source: 'paper2', target: 'attention' },
        { source: 'paper3', target: 'ai' },
        { source: 'paper3', target: 'policy' },
        { source: 'cv', target: 'ai' },
        { source: 'nlp', target: 'ai' },
    ]
};
