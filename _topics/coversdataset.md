---
layout: topic
name: coversdataset
title: CoversDataset
abstract: A dataset to train and test cover detection models.
---

These datasets have been built with the SecondHandSongs <a href='http://secondhandsongs.com'>api</a>.


<ul class="nav nav-tabs" id="myTab" role="tablist">
  <li class="nav-item">
    <a class="nav-link active" id="shs_5-tab" data-toggle="tab" href="#shs_5" role="tab" aria-controls="shs_5" aria-selected="true">$\mathcal{D}_{5+}$</a>
  </li>
  <li class="nav-item">
    <a class="nav-link" id="shs_4-tab" data-toggle="tab" href="#shs_4" role="tab" aria-controls="shs_4" aria-selected="false">$\mathcal{D}_{4-}$</a>
  </li>

</ul>
<div class="tab-content" id="myTabContent">
  <div class="tab-pane fade show active" id="shs_5" role="tabpanel" aria-labelledby="home-tab">
      
      <p class="mt-3">
      This dataset includes 7460 original works. Each work has a minimum of five covers, for a total of 62311 tracks (i.e. 8.4 covers per work in average).
      </p>
      <p>
      We provide here the dominant melody and the multi-pitch representations of these tracks, extracted by our
      model described <a href="https://www.researchgate.net/publication/332434939_On_the_Use_of_U-Net_for_Dominant_Melody_Estimation_in_Polyphonic_Music">here</a>.<br>
      We also provide here the Crema PCP representations of these tracks, extracted with B. McFee's <a href="https://github.com/bmcfee/crema">model</a> 
      described <a href="https://bmcfee.github.io/papers/ismir2017_chord.pdf">here</a>.
      </p>
      
      <p>
      Each representation has been trimmed to 3 (resp. 5) octaves around the mean pitch value for the
      dominant melody (resp. multi-pitch), and only the first 180 seconds are kept. Each representation
      has then been downsampled to a lower resolution, $36 \times 1024$ for dominant melody, $60 \times 1024$ for
      multi-pich. For more details about this processing, please refer to this <a href="https://www.researchgate.net/publication/334193298_Cover_Detection_using_Dominant_Melody_Embeddings">paper</a>.
      </p>
      


      <ul class="list-group mt-3 mb-3">
        <li class="list-group-item"><a href="http://datasets.ircam.fr/coversdataset/shs_5/examples.csv">Examples list</a></li>
        <li class="list-group-item"><a href="http://datasets.ircam.fr/coversdataset/shs_5/f0_cqts_rescaled_3_octaves.tar">Dominant melody representations</a> (7.6G)</li>
        <li class="list-group-item"><a href="http://datasets.ircam.fr/coversdataset/shs_5/multi_f0_cqts_rescaled_5_octaves.tar">Multi-pitch representations</a> (13G)</li>
        <li class="list-group-item"><a href="http://datasets.ircam.fr/coversdataset/shs_5/cpcp_1800x23.tar">Crema PCP representations</a> (5G)</li>
      </ul>
      
      <p>
        Each row in the <code>examples.txt</code> file indicates the work label, followed by its cover track labels, separated by space.
        The corresponding dominant melody representation files are named as <code>track_label.f0_cqt.npy</code>,
        and the corresponding multi-pitch representation files are named as <code>track_label.multi_f0_cqt.npy</code>, while
        the corresponding CPCP representation files are named as <code>track_label.crema.npy</code>
      </p>
            
      <p>
      If you use this dataset, please cite our related <a href="https://www.researchgate.net/publication/334193298_Cover_Detection_using_Dominant_Melody_Embeddings">work</a>:
      </p>
      
      <pre>
      @article{doras2019cover,
        title={Cover detection using dominant melody embeddings},
        author={Doras, Guillaume and Peeters, Geoffroy},
        booktitle={Proceedings of ISMIR(International Society of Music Information Retrieval)},
        year={2019}
      }
      </pre>
  </div>
  <div class="tab-pane fade" id="shs_4" role="tabpanel" aria-labelledby="profile-tab">
      
      
      <p class="mt-3">
      This dataset includes 19445 original works. Each work has a maximum of four covers, for a total of 48483 tracks 
      (i.e. 2.5 covers per work in average). It is totally disjoint from $\mathcal{D}_{5+}$.
      </p>
      
      <p>It is meant to be a more realistic dataset than $\mathcal{D}_{5+}$, because most songs in real-life audio 
      corpora have at most 2 or 3 covers, and we use it as a test set.
      </p>
      
      <p>
      We provide here the dominant melody and the multi-pitch representations of these tracks, extracted by our
      model described <a href="https://www.researchgate.net/publication/332434939_On_the_Use_of_U-Net_for_Dominant_Melody_Estimation_in_Polyphonic_Music">here</a>.<br>
      </p>
                
      <p>
      Each representation has been trimmed to 3 (resp. 5) octaves around the mean pitch value for the
      dominant melody (resp. multi-pitch), and only the first 180 seconds are kept. Each representation
      has then been downsampled to a lower resolution, $36 \times 1024$ for dominant melody, $60 \times 1024$ for
      multi-pich. For more details about this processing, please refer to this <a href="https://www.researchgate.net/publication/334193298_Cover_Detection_using_Dominant_Melody_Embeddings">paper</a>.
      </p>
          
      <ul class="list-group mt-3 mb-3">
              <li class="list-group-item"><a href="http://datasets.ircam.fr/coversdataset/shs_4/examples.csv">Examples list</a></li>
              <li class="list-group-item"><a href="http://datasets.ircam.fr/coversdataset/shs_4/f0_cqts_1024x36.tar.gz">Dominant melody representations</a> (5.9G)</li>
              <li class="list-group-item"><a href="http://datasets.ircam.fr/coversdataset/shs_4/multif0_cqts_1024x60.tar">Multi-pitch representations</a> (9.8G)</li>
              <!--li class="list-group-item"><a href="http://datasets.ircam.fr/coversdataset/shs_4/cpcp_1800x23.tar">Crema PCP representations</a> (5G)</li-->
      </ul>
      
      <p>
      If you use of this dataset, please cite our related <a href="https://www.researchgate.net/publication/336735460_A_Prototypical_Triplet_Loss_for_Cover_Detection">work</a>.
      </p>
      
  </div>
</div>







