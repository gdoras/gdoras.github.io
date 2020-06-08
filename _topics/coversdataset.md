---
layout: topic
name: coversdataset
title: CoversDataset
abstract: A dataset to train and test cover detection models.
---

These datasets have been built with the SecondHandSongs <a href='http://secondhandsongs.com'>api</a>.


<ul class="nav nav-tabs" id="myTab" role="tablist">
  <li class="nav-item">
    <a class="nav-link active" id="shs_5-tab" data-toggle="tab" href="#shs_5" role="tab" aria-controls="shs_5" aria-selected="true">SHS$_{5+}$</a>
  </li>
  <li class="nav-item">
    <a class="nav-link" id="shs_4-tab" data-toggle="tab" href="#shs_4" role="tab" aria-controls="shs_4" aria-selected="false">SHS$_{4-}$</a>
  </li>

</ul>
<div class="tab-content" id="myTabContent">
  <div class="tab-pane fade show active" id="shs_5" role="tabpanel" aria-labelledby="home-tab">
      
      <p class="mt-3">
      This dataset includes 7460 original works. Each work has a minimum of five covers, for a total of 62311 tracks (i.e. 8.4 covers per work in average).
      </p>
      <p>
      We provide here for each track a full spectral representation (the Constant-Q Transform, CQT), two melodic 
      representations (dominant melody and multi-pitch) and two harmonic representations (plain Pitch Class Profile, PCP
      and crema-Pitch Class Profile, crema-PCP).
      
      The CQT and the PCP have been computed with the Librosa v.0.7.1 <a href="https://librosa.github.io/librosa/">library</a>.
      The dominant melody and the multi-pitch were obtained using our model described <a href="https://www.researchgate.net/publication/332434939_On_the_Use_of_U-Net_for_Dominant_Melody_Estimation_in_Polyphonic_Music">here</a>.
      The crema-PCP was obtained with B. McFee's <a href="https://github.com/bmcfee/crema">model</a> described 
      <a href="https://bmcfee.github.io/papers/ismir2017_chord.pdf">here</a>.
      </p>
      
      <p>
      Each representation spans the first 3 minutes audio of each track (shorter tracks are zero-padded), for a final temporal 
      resolution of 93ms per frame and a final frequency resolution is one bin per semi-tone. For the dominant melody,
      only the 3 octaves around the mean pitch have been kept (see <a href="http://archives.ismir.net/ismir2019/paper/000010.pdf">paper</a> for more details).
      
      The PCP and the CQT have been log-compressed and trimmed at -80dB. All features have been globally normalized between [0,1].
      </p>
      
      <ul class="list-group mt-3 mb-3">
        <li class="list-group-item"><a href="http://datasets.ircam.fr/coversdataset/shs_5/examples.csv">Examples list</a></li>
        <li class="list-group-item"><a href="http://datasets.ircam.fr/coversdataset/shs_5/cqts_padded_1937x72.tar.gz">CQT representations</a> (26G)</li>
        <li class="list-group-item"><a href="http://datasets.ircam.fr/coversdataset/shs_5/f0_cqts_padded_1937x36.tar.gz">Dominant melody representations</a> (13G)</li>
        <li class="list-group-item"><a href="http://datasets.ircam.fr/coversdataset/shs_5/multif0_cqts_padded_1937x36.tar.gz">Multi-pitch representations</a> (27G)</li>
        <li class="list-group-item"><a href="http://datasets.ircam.fr/coversdataset/shs_5/pcp_padded_1937x36.tar.gz">PCP representations</a> (5G)</li>
        <li class="list-group-item"><a href="http://datasets.ircam.fr/coversdataset/shs_5/cpcp_padded_1937x36.tar.gz">Crema PCP representations</a> (5G)</li>
      </ul>
      
      <p>
        Each row in the <code>examples.csv</code> file indicates the work label, followed by its cover track labels.
        Each corresponding representation files is named as <code>track_label.ext</code>, where <i>ext</i> is 
        <i>cqt.npz</i>, <i>f0_cqt.npy</i>, <i>multif0_cqt.npz</i>, <i>pcp.npy</i>, <i>cpcp.npy</i> for the CQT, 
        dominant melody, multi-pitch, PCP and crema-PCP, respectively.
      </p>
            
      <p>
      If you use this dataset, please cite our related works about cover detection using  
      <a href="http://archives.ismir.net/ismir2019/paper/000010.pdf">dominant melody</a>
      and <a href="https://arxiv.org/pdf/1910.09862.pdf">multi-pitch</a> representations:
      </p>
      
      <pre>
      @inproceedings{doras2019cover,
        title={Cover detection using dominant melody embeddings},
        author={Doras, Guillaume and Peeters, Geoffroy},
        booktitle={Proceedings of ISMIR(International Society of Music Information Retrieval)},
        year={2019}
      }
      </pre>
      
     <pre>
        @inproceedings{doras2020prototypical,
          title={A Prototypical Triplet Loss for Cover Detection},
          author={Doras, Guillaume and Peeters, Geoffroy},
          booktitle={ICASSP 2020-2020 IEEE International Conference on Acoustics, Speech and Signal Processing (ICASSP)},
          year={2020},
          organization={IEEE}
        }
       </pre>
  </div>
  <div class="tab-pane fade" id="shs_4" role="tabpanel" aria-labelledby="profile-tab">
      
      
      <p class="mt-3">
      This dataset includes 19445 original works. Each work has a maximum of four covers, for a total of 48483 tracks 
      (i.e. 2.5 covers per work in average). It is totally disjoint from SHS$_{5+}$.
      </p>
      
      <p>It is meant to be a more realistic dataset than SHS$_{5+}$, because most songs in real-life audio 
      corpora have at most 2 or 3 covers, and we use it as a test set.
      </p>
      
      <p>
        We provide here for each track a full spectral representation (the Constant-Q Transform, CQT), two melodic 
        representations (dominant melody and multi-pitch) and two harmonic representations (plain Pitch Class Profile, PCP
        and crema-Pitch Class Profile, crema-PCP).
        
        The CQT and the PCP have been computed with the Librosa v.0.7.1 <a href="https://librosa.github.io/librosa/">library</a>.
        The dominant melody and the multi-pitch were obtained using our model described <a href="https://www.researchgate.net/publication/332434939_On_the_Use_of_U-Net_for_Dominant_Melody_Estimation_in_Polyphonic_Music">here</a>.
        The crema-PCP was obtained with B. McFee's <a href="https://github.com/bmcfee/crema">model</a> described 
        <a href="https://bmcfee.github.io/papers/ismir2017_chord.pdf">here</a>.
       </p>
       
       <p>
             As for SHS$_{5+}, each representation spans the first 3 minutes audio of each track (shorter tracks are zero-padded), for a final temporal 
             resolution of 93ms per frame and a final frequency resolution is one bin per semi-tone. For the dominant melody,
             only the 3 octaves around the mean pitch have been kept (see <a href="http://archives.ismir.net/ismir2019/paper/000010.pdf">paper</a> for more details).
             
             The PCP and the CQT have been log-compressed and trimmed at -80dB. All features have been globally normalized between [0,1].
             </p>
          
      <ul class="list-group mt-3 mb-3">
              <li class="list-group-item"><a href="http://datasets.ircam.fr/coversdataset/shs_4/examples.csv">Examples list</a></li>
              <li class="list-group-item"><a href="http://datasets.ircam.fr/coversdataset/shs_4/cqts_padded_1937x72.tar.gz">CQT representations</a> (20G)</li>
              <li class="list-group-item"><a href="http://datasets.ircam.fr/coversdataset/shs_4/f0_cqts_padded_1937x36.tar.gz">Dominant melody representations</a> (10G)</li>
              <li class="list-group-item"><a href="http://datasets.ircam.fr/coversdataset/shs_4/multif0_cqts_padded_1937x36.tar.gz">Multi-pitch representations</a> (21G)</li>
              <li class="list-group-item"><a href="http://datasets.ircam.fr/coversdataset/shs_4/pcp_padded_1937x36.tar.gz">PCP representations</a> (4G)</li>
              <li class="list-group-item"><a href="http://datasets.ircam.fr/coversdataset/shs_4/cpcp_padded_1937x36.tar.gz">Crema PCP representations</a> (4G)</li>
      </ul>
      
      <p>
              Each row in the <code>examples.csv</code> file indicates the work label, followed by its cover track labels.
              Each corresponding representation files is named as <code>track_label.ext</code>, where <i>ext</i> is 
              <i>cqt.npz</i>, <i>f0_cqt.npy</i>, <i>multif0_cqt.npz</i>, <i>pcp.npy</i>, <i>cpcp.npy</i> for the CQT, 
              dominant melody, multi-pitch, PCP and crema-PCP, respectively.
            </p>
                  
            <p>
            If you use this dataset, please cite our related works about cover detection using  
            <a href="http://archives.ismir.net/ismir2019/paper/000010.pdf">dominant melody</a>
            and <a href="https://arxiv.org/pdf/1910.09862.pdf">multi-pitch</a> representations:
            </p>
            
            <pre>
            @inproceedings{doras2019cover,
              title={Cover detection using dominant melody embeddings},
              author={Doras, Guillaume and Peeters, Geoffroy},
              booktitle={Proceedings of ISMIR(International Society of Music Information Retrieval)},
              year={2019}
            }
            </pre>
            
           <pre>
              @inproceedings{doras2020prototypical,
                title={A Prototypical Triplet Loss for Cover Detection},
                author={Doras, Guillaume and Peeters, Geoffroy},
                booktitle={ICASSP 2020-2020 IEEE International Conference on Acoustics, Speech and Signal Processing (ICASSP)},
                year={2020},
                organization={IEEE}
              }
             </pre>
      
  </div>
</div>







